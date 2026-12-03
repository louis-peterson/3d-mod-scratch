#!/usr/bin/env python3
"""Write a readable, deterministic pseudo-code dump of a Scratch project."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_PROJECT = ROOT / "assets" / "project.json"
DEFAULT_OUTPUT = ROOT / "docs" / "project-dump"

OPCODE_LABELS = {
    "event_whenflagclicked": "when green flag clicked",
    "event_whenkeypressed": "when key pressed",
    "event_whenthisspriteclicked": "when this sprite clicked",
    "event_whenbroadcastreceived": "when I receive",
    "event_broadcast": "broadcast",
    "event_broadcastandwait": "broadcast and wait",
    "control_if": "if",
    "control_if_else": "if / else",
    "control_repeat": "repeat",
    "control_repeat_until": "repeat until",
    "control_forever": "forever",
    "control_wait": "wait",
    "control_wait_until": "wait until",
    "control_stop": "stop",
    "control_create_clone_of": "create clone of",
    "control_delete_this_clone": "delete this clone",
    "data_setvariableto": "set variable",
    "data_changevariableby": "change variable by",
    "data_addtolist": "add to list",
    "data_deleteoflist": "delete item from list",
    "data_deletealloflist": "delete all of list",
    "data_insertatlist": "insert into list",
    "data_replaceitemoflist": "replace list item",
    "data_showvariable": "show variable",
    "data_hidevariable": "hide variable",
    "data_showlist": "show list",
    "data_hidelist": "hide list",
    "operator_add": "add",
    "operator_subtract": "subtract",
    "operator_multiply": "multiply",
    "operator_divide": "divide",
    "operator_equals": "equals",
    "operator_gt": "greater than",
    "operator_lt": "less than",
    "operator_and": "and",
    "operator_or": "or",
    "operator_not": "not",
    "operator_join": "join text",
    "operator_contains": "contains",
    "operator_length": "text length",
    "operator_letter_of": "letter of text",
    "operator_random": "pick random",
    "operator_round": "round",
    "operator_mathop": "math function",
    "sensing_askandwait": "ask and wait",
    "sensing_keypressed": "key pressed?",
    "sensing_mousex": "mouse x",
    "sensing_mousey": "mouse y",
    "sensing_mousedown": "mouse down?",
    "sensing_touchingobject": "touching",
    "sensing_touchingcolor": "touching color",
    "sensing_timer": "timer",
    "sensing_resettimer": "reset timer",
    "looks_say": "say",
    "looks_sayforsecs": "say for seconds",
    "looks_think": "think",
    "looks_thinkforsecs": "think for seconds",
    "looks_show": "show",
    "looks_hide": "hide",
    "looks_switchcostumeto": "switch costume",
    "looks_nextcostume": "next costume",
    "looks_setsizeto": "set size",
    "looks_changesizeby": "change size by",
    "looks_seteffectto": "set effect",
    "looks_changeeffectby": "change effect by",
    "looks_cleargraphiceffects": "clear graphic effects",
    "motion_movesteps": "move steps",
    "motion_turnright": "turn clockwise",
    "motion_turnleft": "turn counterclockwise",
    "motion_gotoxy": "go to x/y",
    "motion_setx": "set x",
    "motion_sety": "set y",
    "motion_changexby": "change x by",
    "motion_changeyby": "change y by",
    "motion_pointindirection": "point in direction",
    "motion_pointtowards": "point towards",
    "motion_glidesecstoxy": "glide to x/y",
    "motion_ifonedgebounce": "bounce on edge",
    "pen_clear": "clear pen",
    "pen_stamp": "stamp",
    "pen_penDown": "pen down",
    "pen_penUp": "pen up",
    "procedures_call": "call custom block",
    "procedures_definition": "define custom block",
}


def block_reference(value: Any, blocks: dict[str, Any]) -> str | None:
    if isinstance(value, str):
        return value if value in blocks else None
    if isinstance(value, list):
        for item in value:
            found = block_reference(item, blocks)
            if found:
                return found
    return None


def primitive_text(value: Any) -> str:
    if not isinstance(value, list) or not value:
        return json.dumps(value, ensure_ascii=False)
    kind = value[0]
    if kind in (1, 2, 3):
        for nested in value[1:]:
            if isinstance(nested, list):
                return primitive_text(nested)
    if kind == 12 and len(value) > 2:
        return f"${value[2]}"
    if kind == 13 and len(value) > 2:
        return f"list({value[2]})"
    if kind == 11 and len(value) > 1:
        return f"broadcast({json.dumps(value[1], ensure_ascii=False)})"
    if len(value) > 1 and not isinstance(value[1], (dict, list)):
        return json.dumps(value[1], ensure_ascii=False)
    return json.dumps(value, ensure_ascii=False)


def field_text(value: Any) -> str:
    if isinstance(value, list):
        if len(value) > 1:
            return str(value[1])
        if value:
            return str(value[0])
    return str(value)


def format_expression(
    block_id: str,
    blocks: dict[str, Any],
    depth: int = 0,
    seen: set[str] | None = None,
) -> str:
    if depth > 30:
        return "…"
    seen = set() if seen is None else seen
    if block_id in seen:
        return f"<cycle:{block_id}>"
    block = blocks.get(block_id)
    if not isinstance(block, dict):
        return f"<missing:{block_id}>"
    seen = {*seen, block_id}
    label = OPCODE_LABELS.get(block.get("opcode", ""), block.get("opcode", "block"))
    fields = [field_text(value) for value in block.get("fields", {}).values()]
    args = []
    for name, value in block.get("inputs", {}).items():
        if name.startswith("SUBSTACK"):
            continue
        ref = block_reference(value, blocks)
        rendered = (
            format_expression(ref, blocks, depth + 1, seen)
            if ref
            else primitive_text(value)
        )
        args.append(f"{name.lower()}={rendered}")
    parts = fields + args
    return f"{label}({', '.join(parts)})" if parts else label


def procedure_signature(block: dict[str, Any], blocks: dict[str, Any]) -> str:
    prototype_id = block_reference(
        block.get("inputs", {}).get("custom_block"), blocks
    )
    prototype = blocks.get(prototype_id, {}) if prototype_id else {}
    mutation = prototype.get("mutation", {}) if isinstance(prototype, dict) else {}
    return mutation.get("proccode", "custom block")


def statement_label(block: dict[str, Any], blocks: dict[str, Any]) -> str:
    opcode = block.get("opcode", "unknown")
    if opcode == "procedures_definition":
        return f"define {procedure_signature(block, blocks)}"
    if opcode == "procedures_call":
        mutation = block.get("mutation", {})
        signature = mutation.get("proccode")
        if signature:
            return f"call {signature}"

    label = OPCODE_LABELS.get(opcode, opcode.replace("_", " "))
    fields = [field_text(value) for value in block.get("fields", {}).values()]
    args = []
    for name, value in block.get("inputs", {}).items():
        if name.startswith("SUBSTACK"):
            continue
        ref = block_reference(value, blocks)
        rendered = format_expression(ref, blocks) if ref else primitive_text(value)
        args.append(f"{name.lower()}={rendered}")
    parts = fields + args
    return f"{label} {', '.join(parts)}" if parts else label


def render_chain(
    first_id: str | None,
    blocks: dict[str, Any],
    indent: int,
    visited: set[str],
) -> list[str]:
    lines: list[str] = []
    current_id = first_id
    while current_id and current_id in blocks and current_id not in visited:
        visited.add(current_id)
        block = blocks[current_id]
        if not isinstance(block, dict):
            break
        prefix = "  " * indent
        lines.append(f"{prefix}- {statement_label(block, blocks)}")

        for name, value in block.get("inputs", {}).items():
            if not name.startswith("SUBSTACK"):
                continue
            child_id = block_reference(value, blocks)
            if child_id:
                lines.append(f"{prefix}  {name.lower()}:")
                lines.extend(render_chain(child_id, blocks, indent + 2, visited))
            else:
                lines.append(f"{prefix}  {name.lower()}: (empty)")

        next_id = block.get("next")
        current_id = next_id if isinstance(next_id, str) else None
    return lines


def safe_filename(name: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    return slug or "target"


def dump_target(target: dict[str, Any]) -> str:
    blocks = target.get("blocks", {})
    lines = [
        f"# {target.get('name', 'Unnamed target')}",
        "",
        f"- Stage: {bool(target.get('isStage'))}",
        f"- Blocks: {len(blocks)}",
        f"- Variables: {len(target.get('variables', {}))}",
        f"- Lists: {len(target.get('lists', {}))}",
        f"- Costumes: {len(target.get('costumes', []))}",
        f"- Sounds: {len(target.get('sounds', []))}",
        "",
        "Block names and values are kept as exported. This is a readable structural",
        "dump, not executable JavaScript or a translated implementation.",
        "",
        "## Scripts and custom blocks",
        "",
    ]

    top_level = [
        (block_id, block)
        for block_id, block in blocks.items()
        if isinstance(block, dict) and block.get("topLevel")
    ]
    top_level.sort(
        key=lambda item: (
            item[1].get("y", 0),
            item[1].get("x", 0),
            item[0],
        )
    )
    if not top_level:
        lines.append("(No block scripts.)")
    for block_id, block in top_level:
        lines.append(f"### {statement_label(block, blocks)} — `{block_id}`")
        lines.extend(
            render_chain(block_id, blocks, 0, visited=set())
        )
        lines.append("")

    comments = target.get("comments", {})
    if comments:
        lines.extend(["## Comments", ""])
        for comment_id in sorted(comments):
            comment = comments[comment_id]
            lines.append(f"- `{comment_id}`: {comment.get('text', '')}")
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=DEFAULT_PROJECT)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()

    project = json.loads(args.input.read_text(encoding="utf-8"))
    args.output.mkdir(parents=True, exist_ok=True)
    targets = project.get("targets", [])
    index = [
        "# Project block dump",
        "",
        "Generated from `assets/project.json` by `tools/dump-project.py`.",
        "Names and block logic are preserved as exported; this dump is a porting aid.",
        "",
        "| Target | Scripts | Blocks | Dump |",
        "| --- | ---: | ---: | --- |",
    ]
    names: set[str] = set()
    for target in targets:
        target_name = target.get("name", "target")
        filename = safe_filename(target_name)
        if filename in names:
            raise ValueError(f"Target names produce duplicate dump filename: {filename}")
        names.add(filename)
        output_file = args.output / f"{filename}.md"
        output_file.write_text(dump_target(target), encoding="utf-8")
        blocks = target.get("blocks", {})
        scripts = sum(
            1
            for block in blocks.values()
            if isinstance(block, dict) and block.get("topLevel")
        )
        index.append(
            f"| {target_name} | {scripts} | {len(blocks)} | [{filename}.md]({filename}.md) |"
        )
    (args.output / "README.md").write_text(
        "\n".join(index) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
