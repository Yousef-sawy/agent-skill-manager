// app/components/RichTextEditor.tsx
"use client";

import Image from "@tiptap/extension-image";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TableKit } from "@tiptap/extension-table";
import { Markdown } from "@tiptap/markdown";
import {
  EditorContent,
  useEditor,
  useEditorState,
  type Editor,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Redo2,
  Strikethrough,
  TextQuote,
  Underline,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { useId, useState } from "react";

const extensions = [
  StarterKit.configure({
    link: { openOnClick: false, defaultProtocol: "https" },
  }),
  Markdown,
  // No buttons for these, but skills that contain them must keep them
  Image,
  TableKit,
  TaskList,
  TaskItem.configure({ nested: true }),
];

type Tool = {
  label: string;
  icon: LucideIcon;
  shortcut?: string;
  isActive?: (editor: Editor) => boolean;
  isDisabled?: (editor: Editor) => boolean;
  run: (editor: Editor) => void;
};

const TOOL_GROUPS: Tool[][] = [
  [
    {
      label: "Undo",
      shortcut: "Ctrl+Z",
      icon: Undo2,
      isDisabled: (editor) => !editor.can().undo(),
      run: (editor) => editor.chain().focus().undo().run(),
    },
    {
      label: "Redo",
      shortcut: "Ctrl+Y",
      icon: Redo2,
      isDisabled: (editor) => !editor.can().redo(),
      run: (editor) => editor.chain().focus().redo().run(),
    },
  ],
  [
    {
      label: "Heading",
      icon: Heading2,
      isActive: (editor) => editor.isActive("heading", { level: 2 }),
      run: (editor) =>
        editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Subheading",
      icon: Heading3,
      isActive: (editor) => editor.isActive("heading", { level: 3 }),
      run: (editor) =>
        editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
  ],
  [
    {
      label: "Bold",
      shortcut: "Ctrl+B",
      icon: Bold,
      isActive: (editor) => editor.isActive("bold"),
      run: (editor) => editor.chain().focus().toggleBold().run(),
    },
    {
      label: "Italic",
      shortcut: "Ctrl+I",
      icon: Italic,
      isActive: (editor) => editor.isActive("italic"),
      run: (editor) => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: "Underline",
      shortcut: "Ctrl+U",
      icon: Underline,
      isActive: (editor) => editor.isActive("underline"),
      run: (editor) => editor.chain().focus().toggleUnderline().run(),
    },
    {
      label: "Strikethrough",
      icon: Strikethrough,
      isActive: (editor) => editor.isActive("strike"),
      run: (editor) => editor.chain().focus().toggleStrike().run(),
    },
  ],
  [
    {
      label: "Bullet list",
      icon: List,
      isActive: (editor) => editor.isActive("bulletList"),
      run: (editor) => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: "Numbered list",
      icon: ListOrdered,
      isActive: (editor) => editor.isActive("orderedList"),
      run: (editor) => editor.chain().focus().toggleOrderedList().run(),
    },
    {
      label: "Quote",
      icon: TextQuote,
      isActive: (editor) => editor.isActive("blockquote"),
      run: (editor) => editor.chain().focus().toggleBlockquote().run(),
    },
    {
      label: "Code block",
      icon: Code,
      isActive: (editor) => editor.isActive("codeBlock"),
      run: (editor) => editor.chain().focus().toggleCodeBlock().run(),
    },
  ],
];

const MARKDOWN_SYNTAX =
  /^(#{1,6} |[-*] |\d+\. |> |```)|\*\*\S[^\n]*\*\*|\[[^\]\n]+\]\([^)\n]+\)/m;

// Text copied from a .md file should arrive formatted, not as symbols
function getPastedMarkdown(data: DataTransfer | null) {
  if (!data) return null;
  const isPlain =
    !data.types.includes("text/html") ||
    data.types.includes("vscode-editor-data");
  const text = data.getData("text/plain");
  return isPlain && MARKDOWN_SYNTAX.test(text) ? text : null;
}

export default function RichTextEditor({
  name,
  label,
  defaultValue = "",
}: {
  name: string;
  label: string;
  defaultValue?: string;
}) {
  const labelId = useId();
  // The form submits Markdown; the editor shows it formatted
  const [markdown, setMarkdown] = useState(defaultValue);

  const editor = useEditor({
    extensions,
    content: defaultValue,
    contentType: "markdown",
    immediatelyRender: false, // The editor can only run in the browser
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": labelId,
        class:
          "prose max-w-none break-words min-h-72 p-4 outline-none [&_li>p]:my-0",
      },
    },
    onUpdate: ({ editor }) =>
      setMarkdown(editor.isEmpty ? "" : editor.getMarkdown()),
  });

  return (
    <div className="flex flex-col gap-1">
      <span
        id={labelId}
        className="text-sm"
        onClick={() => editor?.commands.focus()}
      >
        {label}
      </span>
      <input type="hidden" name={name} value={markdown} />
      <div className="border border-base-content/20 rounded-field focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-base-content">
        {editor ? (
          <>
            <Toolbar editor={editor} />
            <EditorContent
              editor={editor}
              onPasteCapture={(event) => {
                const pasted = getPastedMarkdown(event.clipboardData);
                if (pasted === null || editor.isActive("codeBlock")) return;
                event.preventDefault();
                event.stopPropagation();
                editor.commands.insertContent(pasted, {
                  contentType: "markdown",
                });
              }}
            />
          </>
        ) : (
          <div className="skeleton h-84 w-full"></div>
        )}
      </div>
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  // The address being typed, or null while the link box is closed
  const [linkUrl, setLinkUrl] = useState<string | null>(null);
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      active: TOOL_GROUPS.flat()
        .filter((tool) => tool.isActive?.(editor))
        .map((tool) => tool.label),
      disabled: TOOL_GROUPS.flat()
        .filter((tool) => tool.isDisabled?.(editor))
        .map((tool) => tool.label),
      link: editor.isActive("link"),
    }),
  });

  function applyLink() {
    const url = linkUrl?.trim();
    setLinkUrl(null);
    const chain = editor.chain().focus().extendMarkRange("link");
    if (!url) {
      chain.unsetLink().run();
      return;
    }
    const href = /^([a-z][a-z\d+.-]*:|[/#])/i.test(url) ? url : `https://${url}`;
    if (editor.state.selection.empty && !editor.isActive("link")) {
      // Nothing is selected, so the address becomes the link's text
      chain
        .insertContent({
          type: "text",
          text: url,
          marks: [{ type: "link", attrs: { href } }],
        })
        .run();
    } else {
      chain.setLink({ href }).run();
    }
  }

  return (
    <div className="sticky top-0 z-10 bg-base-200 border-b border-base-content/20 rounded-t-field">
      <div
        role="toolbar"
        aria-label="Text formatting"
        className="flex flex-wrap gap-x-3 gap-y-1 p-1"
      >
        {TOOL_GROUPS.map((tools) => (
          <div key={tools[0].label} className="flex">
            {tools.map((tool) => (
              <ToolButton
                key={tool.label}
                label={tool.label}
                shortcut={tool.shortcut}
                icon={tool.icon}
                active={
                  tool.isActive ? state.active.includes(tool.label) : undefined
                }
                disabled={state.disabled.includes(tool.label)}
                onClick={() => tool.run(editor)}
              />
            ))}
          </div>
        ))}
        <ToolButton
          label="Link"
          icon={LinkIcon}
          active={state.link}
          onClick={() =>
            setLinkUrl(
              linkUrl === null ? (editor.getAttributes("link").href ?? "") : null,
            )
          }
        />
      </div>
      {linkUrl !== null && (
        <div className="flex gap-2 p-2 pt-1">
          <input
            autoFocus
            type="text"
            inputMode="url"
            aria-label="Link address"
            placeholder="https://example.com"
            className="input input-sm flex-1"
            value={linkUrl}
            onChange={(event) => setLinkUrl(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault(); // Don't submit the whole form
                applyLink();
              } else if (event.key === "Escape") {
                setLinkUrl(null);
                editor.commands.focus();
              }
            }}
          />
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={applyLink}
          >
            {state.link && !linkUrl.trim() ? "Remove" : "Apply"}
          </button>
        </div>
      )}
    </div>
  );
}

function ToolButton({
  label,
  shortcut,
  icon: Icon,
  active,
  disabled,
  onClick,
}: {
  label: string;
  shortcut?: string;
  icon: LucideIcon;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className="tooltip"
      data-tip={shortcut ? `${label} (${shortcut})` : label}
    >
      <button
        type="button"
        className={`btn btn-sm btn-square ${active ? "btn-primary" : "btn-ghost"}`}
        aria-label={label}
        aria-pressed={active}
        disabled={disabled}
        // Keep the text selected while the button is clicked
        onMouseDown={(event) => event.preventDefault()}
        onClick={onClick}
      >
        <Icon className="size-4" />
      </button>
    </div>
  );
}
