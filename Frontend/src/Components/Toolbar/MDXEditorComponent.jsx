"use client";
import { useState, useEffect } from "react";
import { $getSelection, $isRangeSelection, $createParagraphNode } from "lexical";
import { $createQuoteNode } from "@lexical/rich-text";
import { $patchStyleText, $getSelectionStyleValueForProperty } from "@lexical/selection";
import {
  MDXEditor,
  toolbarPlugin,
  headingsPlugin,
  listsPlugin,
  linkPlugin,
  linkDialogPlugin,
  imagePlugin,
  tablePlugin,
  thematicBreakPlugin,
  markdownShortcutPlugin,
  codeBlockPlugin,
  codeMirrorPlugin,
  directivesPlugin,
  AdmonitionDirectiveDescriptor,
  frontmatterPlugin,
  diffSourcePlugin,
  quotePlugin,
  UndoRedo,
  BoldItalicUnderlineToggles,
  CodeToggle,
  StrikeThroughSupSubToggles,
  ListsToggle,
  BlockTypeSelect,
  CreateLink,
  InsertImage,
  InsertTable,
  InsertThematicBreak,
  InsertCodeBlock,
  InsertAdmonition,
  InsertFrontmatter,
  Separator,
  DiffSourceToggleWrapper,
  useCellValues,
  activeEditor$
} from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';

function getTopLevelElement(selection) {
  const anchorNode = selection.anchor.getNode();
  return anchorNode.getKey() === "root"
    ? anchorNode
    : anchorNode.getTopLevelElementOrThrow();
}

// ── QUOTE ICON ──
function QuoteIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9.5 5C6.46 5 4 7.46 4 10.5C4 13.26 6.02 15.53 8.65 15.93C8.2 17.28 7.14 18.4 5.5 19.1C5.14 19.25 5.02 19.7 5.28 20C5.46 20.2 5.75 20.28 6 20.18C9.5 18.78 11.5 15.9 11.5 12V10.5C11.5 7.46 10.54 5 9.5 5ZM9.5 7C10.05 7 10.5 8.15 10.5 9.5C10.5 10.6 10.15 11.53 9.62 12C8.72 11.68 8 10.62 8 9.5C8 8.15 8.5 7 9.5 7Z"
        fill={color}
      />
      <path
        d="M17.5 5C14.46 5 12 7.46 12 10.5C12 13.26 14.02 15.53 16.65 15.93C16.2 17.28 15.14 18.4 13.5 19.1C13.14 19.25 13.02 19.7 13.28 20C13.46 20.2 13.75 20.28 14 20.18C17.5 18.78 19.5 15.9 19.5 12V10.5C19.5 7.46 18.54 5 17.5 5ZM17.5 7C18.05 7 18.5 8.15 18.5 9.5C18.5 10.6 18.15 11.53 17.62 12C16.72 11.68 16 10.62 16 9.5C16 8.15 16.5 7 17.5 7Z"
        fill={color}
      />
    </svg>
  );
}

// ── HIGHLIGHTER ICON ──
function HighlighterIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12.5 5.5L18.5 11.5L9.5 20.5H3.5V14.5L12.5 5.5Z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M15 3L21 9" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2 21H20" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function QuoteToggle() {
  const [activeEditor] = useCellValues(activeEditor$);
  const [isQuote, setIsQuote] = useState(false);

  useEffect(() => {
    if (!activeEditor) return;
    return activeEditor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        try {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            setIsQuote(getTopLevelElement(selection).getType() === "quote");
          }
        } catch (err) { }
      });
    });
  }, [activeEditor]);

  const toggleQuote = () => {
    if (!activeEditor) return;
    activeEditor.update(() => {
      try {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;

        const topNode = getTopLevelElement(selection);
        const currentlyQuote = topNode.getType() === "quote";

        const newNode = currentlyQuote ? $createParagraphNode() : $createQuoteNode();
        const children = topNode.getChildren();
        children.forEach((child) => newNode.append(child));
        topNode.replace(newNode);
        newNode.selectEnd();
      } catch (err) {
        console.error("Quote toggle failed:", err);
      }
    });
  };

  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={toggleQuote}
      title="Quote"
      className={isQuote ? "mdx-quote-btn active" : "mdx-quote-btn"}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "28px",
        height: "28px",
        border: "none",
        borderRadius: "4px",
        background: isQuote ? "#f0e4cc" : "transparent",
        cursor: "pointer",
      }}
    >
      <QuoteIcon color={isQuote ? "#a1750f" : "#555"} />
    </button>
  );
}

// ── HIGHLIGHT TOGGLE ──
function HighlightToggle() {
  const [activeEditor] = useCellValues(activeEditor$);
  const [isHighlighted, setIsHighlighted] = useState(false);

  const HIGHLIGHT_COLOR = "#f1e165b4";

  useEffect(() => {
    if (!activeEditor) return;
    return activeEditor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        try {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            const bg = $getSelectionStyleValueForProperty(selection, "background-color", "");
            setIsHighlighted(bg === HIGHLIGHT_COLOR);
          }
        } catch (err) { }
      });
    });
  }, [activeEditor]);

  const toggleHighlight = () => {
    if (!activeEditor) return;
    activeEditor.update(() => {
      try {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;

        const currentBg = $getSelectionStyleValueForProperty(selection, "background-color", "");
        const alreadyHighlighted = currentBg === HIGHLIGHT_COLOR;

        $patchStyleText(
          selection,
          alreadyHighlighted
            ? {
                "background-color": null,
                "border-radius": null,
                padding: null,
              }
            : {
                "background-color": HIGHLIGHT_COLOR,
                "border-radius": "2px",
                padding: "0 1px",
              }
        );
      } catch (err) {
        console.error("Highlight toggle failed:", err);
      }
    });
  };

  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={toggleHighlight}
      title="Highlight text"
      className={isHighlighted ? "mdx-highlight-btn active" : "mdx-highlight-btn"}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "28px",
        height: "28px",
        border: "none",
        borderRadius: "4px",
        background: isHighlighted ? "#d8d194" : "transparent",
        cursor: "pointer",
      }}
    >
      <HighlighterIcon color={isHighlighted ? "#7a6a00" : "#555"} />
    </button>
  );
}

function HashtagToggle() {
  const [activeEditor] = useCellValues(activeEditor$);
  const [isHashtag, setIsHashtag] = useState(false);

  useEffect(() => {
    if (!activeEditor) return;
    return activeEditor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        try {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            const bg = $getSelectionStyleValueForProperty(selection, "background-color", "");
            setIsHashtag(bg === "#f0e4cc");
          }
        } catch (err) { }
      });
    });
  }, [activeEditor]);

  const toggleHashtag = () => {
    if (!activeEditor) return;
    activeEditor.update(() => {
      try {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;

        const topNode = getTopLevelElement(selection);
        if (topNode.getType() !== "paragraph") {
          const newNode = $createParagraphNode();
          const children = topNode.getChildren();
          children.forEach((child) => newNode.append(child));
          topNode.replace(newNode);
        }

        const currentBg = $getSelectionStyleValueForProperty(selection, "background-color", "");
        const alreadyHashtag = currentBg === "#f0e4cc";

        $patchStyleText(
          selection,
          alreadyHashtag
            ? {
                "background-color": null,
                color: null,
                padding: null,
                "border-radius": null,
                "font-weight": null,
              }
            : {
                "background-color": "#f0e4cc",
                color: "#a1750f",
                padding: "2px 8px",
                "border-radius": "999px",
                "font-weight": "600",
              }
        );
      } catch (err) {
        console.error("Hashtag toggle failed:", err);
      }
    });
  };

  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={toggleHashtag}
      title="Hashtag style"
      className={isHashtag ? "mdx-hashtag-btn active" : "mdx-hashtag-btn"}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "28px",
        height: "28px",
        border: "none",
        borderRadius: "4px",
        background: isHashtag ? "#f0e4cc" : "transparent",
        cursor: "pointer",
        fontFamily: "inherit",
        fontWeight: "bold",
        fontSize: "16px",
        color: isHashtag ? "#a1750f" : "#555",
        lineHeight: 1,
      }}
    >
      #
    </button>
  );
}

export default function MDXEditorComponent({
  onChange,
  initialContent = ""
}) {

async function imageUploadHandler(file) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.barosche.com";
  const formData = new FormData();
  formData.append('image', file);
  const response = await fetch(`${API_URL}/api/blogs/upload-image`, {
    method: 'POST',
    body: formData
  });
  if (!response.ok) {
    const errText = await response.text();
    console.error("Image upload failed:", response.status, errText);
    throw new Error("Image upload failed");
  }
  const json = await response.json();

  const imageUrl = json.url.startsWith("http")
    ? json.url
    : `${API_URL}${json.url}`;

  return imageUrl;
}

  return (
    <MDXEditor
      markdown={initialContent || ""}
      onChange={onChange}
      className="mdxeditor-root"
      plugins={[
        headingsPlugin(),
        listsPlugin(),
        linkPlugin(),
        linkDialogPlugin(),
        imagePlugin({ imageUploadHandler }),
        tablePlugin(),
        thematicBreakPlugin(),
        markdownShortcutPlugin(),
        quotePlugin(),
        codeBlockPlugin({ defaultCodeBlockLanguage: 'js' }),
        codeMirrorPlugin({ codeBlockLanguages: { js: 'JavaScript', css: 'CSS', html: 'HTML' } }),
        directivesPlugin({ directiveDescriptors: [AdmonitionDirectiveDescriptor] }),
        frontmatterPlugin(),
        diffSourcePlugin({ viewMode: 'rich-text', diffMarkdown: '' }),
        toolbarPlugin({
          toolbarContents: () => (
            <DiffSourceToggleWrapper>
              <UndoRedo />
              <Separator />
              <BoldItalicUnderlineToggles />
              <CodeToggle />
              <Separator />
              <StrikeThroughSupSubToggles />
              <Separator />
              <QuoteToggle />
              <HighlightToggle />
              <HashtagToggle />
              <Separator />
              <ListsToggle />
              <Separator />
              <BlockTypeSelect />
              <Separator />
              <CreateLink />
              <InsertImage />
              <InsertTable />
              <InsertThematicBreak />
              <InsertCodeBlock />
              <InsertAdmonition />
              <Separator />
              <InsertFrontmatter />
            </DiffSourceToggleWrapper>
          )
        })
      ]}
    />
  );
}