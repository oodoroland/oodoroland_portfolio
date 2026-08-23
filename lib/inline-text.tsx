import { Fragment, type ReactNode } from "react";
import { Counter } from "@/components/ui/Counter";

const TOKEN_PATTERN = /\*\*(.+?)\*\*|\{\{(\d+)\}\}/g;

function parseInline(text: string, countersActive: boolean, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  const pattern = new RegExp(TOKEN_PATTERN);

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<Fragment key={`${keyPrefix}t${index++}`}>{text.slice(lastIndex, match.index)}</Fragment>);
    }
    if (match[1] !== undefined) {
      nodes.push(
        <strong key={`${keyPrefix}b${index}`}>
          {parseInline(match[1], countersActive, `${keyPrefix}b${index++}-`)}
        </strong>
      );
    } else if (match[2] !== undefined) {
      nodes.push(<Counter key={`${keyPrefix}c${index++}`} target={Number(match[2])} active={countersActive} />);
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={`${keyPrefix}t${index++}`}>{text.slice(lastIndex)}</Fragment>);
  }

  return nodes;
}

interface InlineTextProps {
  text: string;
  countersActive?: boolean;
}

// Supports `**bold**` spans and `{{268}}` animated-counter tokens.
export function InlineText({ text, countersActive = false }: InlineTextProps) {
  return <>{parseInline(text, countersActive, "")}</>;
}
