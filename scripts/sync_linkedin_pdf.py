#!/usr/bin/env python3
"""Sync portfolio data (src/data/profile.ts and README.md) from linkedin/Profile.pdf.

Preserves:
- Existing bilingual PT / EN structure in src/data/profile.ts
- Existing Featured Projects list
- Top Skills highlights (JavaScript, n8n, Python, Java)
- Core stack items (Vue.js, Angular, LangGraph) and Leadership entries
- Privacy: strips phone numbers and residential addresses before writing any file
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_PDF_PATH = ROOT_DIR / "linkedin" / "Profile.pdf"
PROFILE_TS_PATH = ROOT_DIR / "src" / "data" / "profile.ts"
README_PATH = ROOT_DIR / "README.md"

PINNED_TOP_SKILLS = ["JavaScript", "n8n", "Python", "Java"]
PINNED_CATEGORY_SKILLS: dict[str, list[str]] = {
    "frontend": ["Vue.js", "Angular"],
    "ai": ["LangGraph"],
}

# Privacy patterns: Brazilian/international phone numbers & street/postal addresses
PHONE_PATTERN = re.compile(
    r"(?:\+?\d{1,3}[\s.\-]?)?(?:\(\d{2,3}\)|\b\d{2}\b)[\s.\-]?\d{4,5}[\s.\-]?\d{4}\b"
)
PHONE_LABEL_PATTERN = re.compile(
    r"\b(?:tel(?:efone)?|cel(?:ular)?|phone|mobile|whatsapp)\s*:?.*",
    re.IGNORECASE,
)
CEP_PATTERN = re.compile(r"\b\d{5}-\d{3}\b")
ADDRESS_LINE_PATTERN = re.compile(
    r"^\s*(?:rua|r\.|av\.|avenida|travessa|tv\.|alameda|rodovia|estrada|praça|largo|street|st\.|ave\.|avenue|road|rd\.|blvd\.|apt\.?|apto\.?|bloco|casa|cep)\b",
    re.IGNORECASE,
)
PAGE_FOOTER_PATTERN = re.compile(
    r"^(?:Page|Página)\s+\d+\s+(?:of|de)\s+\d+$", re.IGNORECASE
)

EMAIL_PATTERN = re.compile(r"[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}")
LINKEDIN_URL_PATTERN = re.compile(
    r"(?:https?://)?(?:www\.)?linkedin\.com/in/[A-Za-z0-9\-_%]+", re.IGNORECASE
)
GITHUB_URL_PATTERN = re.compile(
    r"(?:https?://)?(?:www\.)?github\.com/[A-Za-z0-9\-_]+", re.IGNORECASE
)
AWS_BUILDER_PATTERN = re.compile(
    r"(?:https?://)?(?:community\.aws|builder\.aws\.com)(?:/[^\s)]*)?",
    re.IGNORECASE,
)

# Section headings found in LinkedIn PDF exports (PT and EN)
SECTION_HEADINGS: dict[str, str] = {
    "contato": "contact",
    "contact": "contact",
    "principais competências": "top_skills",
    "top skills": "top_skills",
    "idiomas": "languages",
    "languages": "languages",
    "certificações": "certifications",
    "certifications": "certifications",
    "licenses & certifications": "certifications",
    "licenças e certificados": "certifications",
    "honors-awards": "honors",
    "prêmios e reconhecimentos": "honors",
    "resumo": "summary",
    "summary": "summary",
    "experiência": "experience",
    "experience": "experience",
    "formação acadêmica": "education",
    "education": "education",
}

DATE_RANGE_PATTERN = re.compile(
    r"(?:"
    r"(?:jan(?:eiro)?|fev(?:ereiro)?|mar(?:ço)?|abr(?:il)?|mai(?:o)?|jun(?:ho)?|"
    r"jul(?:ho)?|ago(?:sto)?|set(?:embro)?|out(?:ubro)?|nov(?:embro)?|dez(?:embro)?|"
    r"january|february|march|april|may|june|july|august|september|october|november|december|"
    r"jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)"
    r"(?:\s*(?:de\s+)?|/)\d{4}|\b(?:19|20)\d{2}\b"
    r")\s*[-–—]\s*"
    r"(?:presente|atual|present|"
    r"(?:jan(?:eiro)?|fev(?:ereiro)?|mar(?:ço)?|abr(?:il)?|mai(?:o)?|jun(?:ho)?|"
    r"jul(?:ho)?|ago(?:sto)?|set(?:embro)?|out(?:ubro)?|nov(?:embro)?|dez(?:embro)?|"
    r"january|february|march|april|may|june|july|august|september|october|november|december|"
    r"jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)"
    r"(?:\s*(?:de\s+)?|/)\d{4}|\b(?:19|20)\d{2}\b)",
    re.IGNORECASE,
)

LANGUAGE_LEVEL_MAP_PT = {
    "native or bilingual": "Nativo",
    "nativo ou bilíngue": "Nativo",
    "nativo": "Nativo",
    "native": "Nativo",
    "full professional": "Avançado",
    "profissional completo": "Avançado",
    "professional working": "Avançado",
    "avançado": "Avançado",
    "advanced": "Avançado",
    "limited working": "Intermediário",
    "intermediário": "Intermediário",
    "intermediate": "Intermediário",
    "elementary": "Básico",
    "básico": "Básico",
    "basic": "Básico",
}

LANGUAGE_LEVEL_MAP_EN = {
    "native or bilingual": "Native",
    "nativo ou bilíngue": "Native",
    "nativo": "Native",
    "native": "Native",
    "full professional": "Advanced",
    "profissional completo": "Advanced",
    "professional working": "Advanced",
    "avançado": "Advanced",
    "advanced": "Advanced",
    "limited working": "Intermediate",
    "intermediário": "Intermediate",
    "intermediate": "Intermediate",
    "elementary": "Basic",
    "básico": "Basic",
    "basic": "Basic",
}

LANGUAGE_NAME_TO_PT = {
    "portuguese": "Português",
    "português": "Português",
    "english": "Inglês",
    "inglês": "Inglês",
    "spanish": "Espanhol",
    "espanhol": "Espanhol",
}

LANGUAGE_NAME_TO_EN = {
    "portuguese": "Portuguese",
    "português": "Portuguese",
    "english": "English",
    "inglês": "English",
    "spanish": "Spanish",
    "espanhol": "Spanish",
}

SKILL_CATEGORY_HINTS: dict[str, set[str]] = {
    "languages": {"javascript", "typescript", "python", "java", "php", "go", "golang", "c#", "c++", "rust", "kotlin", "ruby"},
    "frontend": {"react", "react.js", "vite", "html", "html5", "css", "css3", "tailwind", "tailwind css", "styled components", "vue", "vue.js", "vue 3", "angular", "next.js", "nextjs", "sass"},
    "backend": {"node.js", "nodejs", "spring", "spring boot", "fastapi", "express", "nestjs", "rest", "apis rest", "apis restful", "restful apis", "graphql", "clean code", "arquitetura modular", "modular architecture"},
    "data": {"postgresql", "postgres", "mysql", "sql server", "mongodb", "redis", "sqlite", "supabase", "prisma", "sql"},
    "ai": {"n8n", "langgraph", "langchain", "fastmcp", "rag", "vector store", "agentes de ia", "ai agents", "gemini", "gemini api", "openai", "llm"},
    "tools": {"git", "github", "git/github", "docker", "vercel", "aws", "figma", "power bi", "scrum", "kanban", "sonarqube", "ci/cd", "linux"},
}


# ---------------------------------------------------------------------------
# Lightweight TypeScript object literal parser & serializer
# ---------------------------------------------------------------------------

class TSObjectParser:
    """Recursive-descent parser for TypeScript object/array literals in profile.ts."""

    def __init__(self, source: str, pos: int = 0) -> None:
        self.src = source
        self.n = len(source)
        self.pos = pos

    def skip_ws_and_comments(self) -> None:
        while self.pos < self.n:
            ch = self.src[self.pos]
            if ch.isspace():
                self.pos += 1
            elif self.src.startswith("//", self.pos):
                nl = self.src.find("\n", self.pos)
                self.pos = self.n if nl == -1 else nl + 1
            elif self.src.startswith("/*", self.pos):
                end = self.src.find("*/", self.pos + 2)
                if end == -1:
                    raise ValueError("Unterminated block comment in profile.ts")
                self.pos = end + 2
            else:
                break

    def parse_value(self) -> Any:
        self.skip_ws_and_comments()
        if self.pos >= self.n:
            raise ValueError("Unexpected end of input while parsing value")
        ch = self.src[self.pos]
        if ch == "{":
            return self.parse_object()
        if ch == "[":
            return self.parse_array()
        if ch in ('"', "'"):
            return self.parse_string()
        if self.src.startswith("true", self.pos) and not self._is_ident_char(self.pos + 4):
            self.pos += 4
            return True
        if self.src.startswith("false", self.pos) and not self._is_ident_char(self.pos + 5):
            self.pos += 5
            return False
        if self.src.startswith("null", self.pos) and not self._is_ident_char(self.pos + 4):
            self.pos += 4
            return None
        if ch == "-" or ch.isdigit():
            return self.parse_number()
        raise ValueError(f"Unexpected token at offset {self.pos}: {self.src[self.pos:self.pos + 24]!r}")

    def _is_ident_char(self, idx: int) -> bool:
        if idx >= self.n:
            return False
        c = self.src[idx]
        return c.isalnum() or c in ("_", "$")

    def parse_string(self) -> str:
        quote = self.src[self.pos]
        self.pos += 1
        chars: list[str] = []
        while self.pos < self.n:
            ch = self.src[self.pos]
            if ch == quote:
                self.pos += 1
                return "".join(chars)
            if ch == "\\":
                self.pos += 1
                if self.pos >= self.n:
                    raise ValueError("Unterminated escape sequence")
                esc = self.src[self.pos]
                self.pos += 1
                escape_map = {
                    '"': '"',
                    "'": "'",
                    "\\": "\\",
                    "/": "/",
                    "b": "\b",
                    "f": "\f",
                    "n": "\n",
                    "r": "\r",
                    "t": "\t",
                }
                if esc in escape_map:
                    chars.append(escape_map[esc])
                elif esc == "u":
                    hex_digits = self.src[self.pos : self.pos + 4]
                    chars.append(chr(int(hex_digits, 16)))
                    self.pos += 4
                else:
                    chars.append(esc)
            else:
                chars.append(ch)
                self.pos += 1
        raise ValueError("Unterminated string literal")

    def parse_number(self) -> int | float:
        start = self.pos
        if self.src[self.pos] == "-":
            self.pos += 1
        while self.pos < self.n and (self.src[self.pos].isdigit() or self.src[self.pos] == "."):
            self.pos += 1
        raw = self.src[start : self.pos]
        return float(raw) if "." in raw else int(raw)

    def parse_identifier(self) -> str:
        start = self.pos
        while self.pos < self.n and self._is_ident_char(self.pos):
            self.pos += 1
        if self.pos == start:
            raise ValueError(f"Expected identifier at offset {self.pos}")
        return self.src[start : self.pos]

    def parse_array(self) -> list[Any]:
        assert self.src[self.pos] == "["
        self.pos += 1
        items: list[Any] = []
        while True:
            self.skip_ws_and_comments()
            if self.pos >= self.n:
                raise ValueError("Unterminated array literal")
            if self.src[self.pos] == "]":
                self.pos += 1
                return items
            items.append(self.parse_value())
            self.skip_ws_and_comments()
            if self.pos < self.n and self.src[self.pos] == ",":
                self.pos += 1
            elif self.pos < self.n and self.src[self.pos] == "]":
                self.pos += 1
                return items
            else:
                raise ValueError(f"Expected ',' or ']' at offset {self.pos}")

    def parse_object(self) -> dict[str, Any]:
        assert self.src[self.pos] == "{"
        self.pos += 1
        obj: dict[str, Any] = {}
        while True:
            self.skip_ws_and_comments()
            if self.pos >= self.n:
                raise ValueError("Unterminated object literal")
            if self.src[self.pos] == "}":
                self.pos += 1
                return obj
            if self.src[self.pos] in ('"', "'"):
                key = self.parse_string()
            else:
                key = self.parse_identifier()
            self.skip_ws_and_comments()
            if self.pos >= self.n or self.src[self.pos] != ":":
                raise ValueError(f"Expected ':' after key {key!r} at offset {self.pos}")
            self.pos += 1
            obj[key] = self.parse_value()
            self.skip_ws_and_comments()
            if self.pos < self.n and self.src[self.pos] == ",":
                self.pos += 1
            elif self.pos < self.n and self.src[self.pos] == "}":
                self.pos += 1
                return obj
            else:
                raise ValueError(f"Expected ',' or '}}' at offset {self.pos}")


def parse_existing_profile_ts(ts_content: str) -> tuple[str, dict[str, Any], dict[str, Any]]:
    base_match = re.search(r"export const profileBase\s*=\s*", ts_content)
    data_match = re.search(
        r"export const profileData\s*:\s*Record<Language,\s*LocalizedProfile>\s*=\s*",
        ts_content,
    )
    if not base_match or not data_match:
        raise ValueError(
            "src/data/profile.ts does not contain expected profileBase/profileData exports."
        )

    header = ts_content[: base_match.start()]
    base_parser = TSObjectParser(ts_content, base_match.end())
    profile_base = base_parser.parse_value()

    data_parser = TSObjectParser(ts_content, data_match.end())
    profile_data = data_parser.parse_value()
    return header, profile_base, profile_data


def _is_valid_ts_ident(key: str) -> bool:
    return bool(re.match(r"^[A-Za-z_$][A-Za-z0-9_$]*$", key))


def format_ts_value(value: Any, indent: int = 0) -> str:
    pad = " " * indent
    next_pad = " " * (indent + 2)

    if value is None:
        return "null"
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, (int, float)):
        return str(value)
    if isinstance(value, str):
        return json.dumps(value, ensure_ascii=False)
    if isinstance(value, list):
        if not value:
            return "[]"
        if all(isinstance(v, str) for v in value):
            inline = "[" + ", ".join(json.dumps(v, ensure_ascii=False) for v in value) + "]"
            if len(inline) + indent <= 88:
                return inline
        lines = ["["]
        for item in value:
            lines.append(f"{next_pad}{format_ts_value(item, indent + 2)},")
        lines.append(f"{pad}]")
        return "\n".join(lines)
    if isinstance(value, dict):
        if not value:
            return "{}"
        lines = ["{"]
        for k, v in value.items():
            key_str = k if _is_valid_ts_ident(k) else json.dumps(k, ensure_ascii=False)
            lines.append(f"{next_pad}{key_str}: {format_ts_value(v, indent + 2)},")
        lines.append(f"{pad}}}")
        return "\n".join(lines)
    raise TypeError(f"Unsupported value type for TS serialization: {type(value)}")


def render_profile_ts(header: str, profile_base: dict[str, Any], profile_data: dict[str, Any]) -> str:
    base_ts = format_ts_value(profile_base, 0)
    data_ts = format_ts_value(profile_data, 0)
    return (
        f"{header}"
        f"export const profileBase = {base_ts} as const;\n\n"
        f"export const profileData: Record<Language, LocalizedProfile> = {data_ts};\n"
    )


# ---------------------------------------------------------------------------
# Privacy sanitization
# ---------------------------------------------------------------------------

def is_sensitive_line(line: str) -> bool:
    stripped = line.strip()
    if not stripped:
        return False
    if PHONE_PATTERN.search(stripped) or PHONE_LABEL_PATTERN.search(stripped):
        return True
    if CEP_PATTERN.search(stripped) or ADDRESS_LINE_PATTERN.search(stripped):
        return True
    return False


def sanitize_text(text: str) -> str:
    cleaned = PHONE_PATTERN.sub("", text)
    cleaned = CEP_PATTERN.sub("", cleaned)
    cleaned = re.sub(r"\s*\((?:Mobile|Home|Work|Celular|Residencial)\)", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"[ \t]{2,}", " ", cleaned)
    return cleaned.strip(" ,-|•")


def sanitize_location(raw: str) -> str:
    if is_sensitive_line(raw):
        parts = [p.strip() for p in raw.split(",") if p.strip() and not is_sensitive_line(p)]
        raw = ", ".join(parts[-3:]) if parts else ""
    cleaned = sanitize_text(raw)
    cleaned = re.sub(r"\b(?:Area|Região)\b", "", cleaned, flags=re.IGNORECASE).strip(" ,-")
    return cleaned


def assert_no_sensitive_data(content: str, label: str) -> None:
    if PHONE_PATTERN.search(content):
        raise ValueError(f"Privacy check failed: phone number pattern detected in {label}.")
    if CEP_PATTERN.search(content):
        raise ValueError(f"Privacy check failed: postal code (CEP) detected in {label}.")


# ---------------------------------------------------------------------------
# LinkedIn PDF extraction
# ---------------------------------------------------------------------------

def read_pdf_text(pdf_path: Path) -> str:
    if not pdf_path.exists():
        raise FileNotFoundError(
            f"LinkedIn PDF not found at {pdf_path}. Export your profile from LinkedIn "
            "(More -> Save to PDF) and save it to linkedin/Profile.pdf."
        )

    try:
        from pypdf import PdfReader  # type: ignore import-not-found
    except ImportError as exc:
        raise RuntimeError(
            "Missing dependency 'pypdf'. Install it with: pip install pypdf"
        ) from exc

    try:
        reader = PdfReader(str(pdf_path))
    except Exception as exc:
        raise ValueError(f"Failed to read PDF {pdf_path}: {exc}") from exc

    if not reader.pages:
        raise ValueError(f"PDF {pdf_path} has no pages.")

    pages_text: list[str] = []
    for page in reader.pages:
        extracted = page.extract_text() or ""
        if extracted.strip():
            pages_text.append(extracted)

    full_text = "\n".join(pages_text).strip()
    if len(full_text) < 40:
        raise ValueError(
            f"Could not extract readable text from {pdf_path} (file may be image-only or corrupted)."
        )
    return full_text


def detect_pdf_language(text: str) -> str:
    lower = text.lower()
    pt_hits = sum(
        1
        for kw in ("resumo", "experiência", "formação acadêmica", "principais competências", "certificações")
        if kw in lower
    )
    en_hits = sum(
        1
        for kw in ("summary", "experience", "education", "top skills", "certifications")
        if kw in lower
    )
    return "en" if en_hits > pt_hits else "pt"


def normalize_url(raw: str) -> str:
    url = raw.strip().rstrip(".,;)")
    if not url.startswith(("http://", "https://")):
        url = f"https://{url}"
    return url


SIDEBAR_SECTIONS = {"contact", "top_skills", "languages", "certifications", "honors"}
MAIN_SECTIONS = {"summary", "experience", "education"}


def split_sections(
    lines: list[str],
) -> tuple[list[str], dict[str, list[str]], list[str]]:
    preamble: list[str] = []
    sections: dict[str, list[str]] = {}
    section_order: list[str] = []
    current_section: str | None = None

    for raw_line in lines:
        line = raw_line.strip()
        if not line or PAGE_FOOTER_PATTERN.match(line):
            continue
        key = SECTION_HEADINGS.get(line.lower())
        if key:
            current_section = key
            if key not in sections:
                sections[key] = []
                section_order.append(key)
            continue
        if current_section is None:
            preamble.append(line)
        else:
            sections[current_section].append(line)

    return preamble, sections, section_order


def _looks_like_location(line: str) -> bool:
    if "," not in line or len(line) > 70 or is_sensitive_line(line):
        return False
    low = line.lower()
    return any(
        kw in low
        for kw in ("brasil", "brazil", "paraná", "pr", "curitiba", "são paulo", "rio de janeiro", "area")
    )


def _extract_main_header_from_sidebar_tail(
    sections: dict[str, list[str]], section_order: list[str]
) -> list[str]:
    """Handle LinkedIn two-column PDFs where sidebar sections precede the main header."""
    for idx, sec in enumerate(section_order):
        if sec in MAIN_SECTIONS and idx > 0:
            prev_sec = section_order[idx - 1]
            if prev_sec not in SIDEBAR_SECTIONS:
                return []
            prev_lines = sections.get(prev_sec, [])
            if len(prev_lines) >= 2 and _looks_like_location(prev_lines[-1]):
                # Pull trailing [Name, Headline..., Location] lines out of the sidebar section
                take = min(4, len(prev_lines))
                tail = prev_lines[-take:]
                # Keep only from the first line that looks like a person's name (2-6 words, no '|', no '(')
                start_offset = 0
                for offset, candidate in enumerate(tail[:-1]):
                    words = candidate.split()
                    if (
                        2 <= len(words) <= 6
                        and "|" not in candidate
                        and "(" not in candidate
                        and not _looks_like_location(candidate)
                    ):
                        start_offset = offset
                        break
                extracted_header = tail[start_offset:]
                sections[prev_sec] = prev_lines[: len(prev_lines) - len(extracted_header)]
                return extracted_header
            return []
    return []


def parse_experiences(lines: list[str]) -> list[dict[str, Any]]:
    experiences: list[dict[str, Any]] = []
    i = 0
    n = len(lines)

    while i < n:
        # Find next date range line; the two non-sensitive lines immediately above are company & role
        date_idx = None
        for j in range(i, n):
            if DATE_RANGE_PATTERN.search(lines[j]):
                date_idx = j
                break
        if date_idx is None:
            break

        header_lines = [
            sanitize_text(l)
            for l in lines[i:date_idx]
            if l.strip() and not is_sensitive_line(l)
        ]
        company = header_lines[-2] if len(header_lines) >= 2 else ""
        role = header_lines[-1] if len(header_lines) >= 1 else ""

        period_raw = re.sub(r"\s*\([^)]*\)\s*$", "", lines[date_idx]).strip()
        period = sanitize_text(period_raw)

        # Find where next experience starts
        next_date_idx = None
        for k in range(date_idx + 1, n):
            if DATE_RANGE_PATTERN.search(lines[k]):
                next_date_idx = k
                break

        body_end = max(date_idx + 1, next_date_idx - 2) if next_date_idx is not None else n
        body_lines = [
            l.strip()
            for l in lines[date_idx + 1 : body_end]
            if l.strip() and not is_sensitive_line(l)
        ]

        location = ""
        activities: list[str] = []
        if body_lines and len(body_lines[0]) <= 60 and "," in body_lines[0] and not body_lines[0].startswith(("•", "-")):
            location = sanitize_location(body_lines[0])
            body_lines = body_lines[1:]

        current_bullet = ""
        for bl in body_lines:
            if bl.startswith(("•", "-", "▪", "●")):
                if current_bullet:
                    activities.append(sanitize_text(current_bullet))
                current_bullet = bl.lstrip("•-▪● ").strip()
            elif current_bullet:
                current_bullet = f"{current_bullet} {bl}"
            else:
                current_bullet = bl
        if current_bullet:
            activities.append(sanitize_text(current_bullet))

        activities = [a for a in activities if a]

        if company and role:
            experiences.append(
                {
                    "company": company,
                    "role": role,
                    "period": period,
                    "location": location,
                    "activities": activities,
                }
            )

        i = body_end if body_end > date_idx else date_idx + 1

    return experiences


def parse_education(lines: list[str]) -> list[dict[str, str]]:
    education: list[dict[str, str]] = []
    clean_lines = [l.strip() for l in lines if l.strip() and not is_sensitive_line(l)]
    idx = 0
    while idx < len(clean_lines):
        institution = sanitize_text(clean_lines[idx])
        degree = ""
        period = ""
        if idx + 1 < len(clean_lines):
            detail = clean_lines[idx + 1]
            if "·" in detail:
                deg_part, per_part = detail.split("·", 1)
                degree = sanitize_text(deg_part)
                period = sanitize_text(per_part.strip(" ()"))
                idx += 2
            else:
                degree = sanitize_text(detail)
                idx += 2
                if idx < len(clean_lines) and DATE_RANGE_PATTERN.search(clean_lines[idx]):
                    period = sanitize_text(clean_lines[idx].strip(" ()"))
                    idx += 1
        else:
            idx += 1

        if institution and degree:
            education.append(
                {
                    "institution": institution,
                    "degree": degree,
                    "period": period,
                }
            )
    return education


def parse_languages(lines: list[str], target_lang: str) -> list[dict[str, str]]:
    parsed: list[dict[str, str]] = []
    level_map = LANGUAGE_LEVEL_MAP_PT if target_lang == "pt" else LANGUAGE_LEVEL_MAP_EN
    name_map = LANGUAGE_NAME_TO_PT if target_lang == "pt" else LANGUAGE_NAME_TO_EN

    for line in lines:
        m = re.match(r"^([A-Za-zÀ-ÿ\s]+?)\s*\(([^)]+)\)\s*$", line.strip())
        if not m:
            continue
        raw_name = m.group(1).strip()
        raw_level = m.group(2).strip().lower()
        name = name_map.get(raw_name.lower(), raw_name)
        level = level_map.get(raw_level, m.group(2).strip())
        parsed.append({"name": name, "level": level})
    return parsed


def extract_linkedin_profile(full_text: str) -> dict[str, Any]:
    raw_lines = [l.rstrip() for l in full_text.splitlines()]
    preamble, sections, section_order = split_sections(raw_lines)
    pdf_lang = detect_pdf_language(full_text)

    contact_blob = "\n".join(sections.get("contact", []) + preamble)
    email_match = EMAIL_PATTERN.search(contact_blob)
    linkedin_match = LINKEDIN_URL_PATTERN.search(full_text)
    github_match = GITHUB_URL_PATTERN.search(full_text)
    aws_match = AWS_BUILDER_PATTERN.search(full_text)

    # Extract name, headline, location from preamble or from the main-column header
    header_candidates = list(preamble)
    if not header_candidates:
        header_candidates = _extract_main_header_from_sidebar_tail(
            sections, section_order
        )

    safe_preamble = [
        l.strip()
        for l in header_candidates
        if l.strip()
        and not is_sensitive_line(l)
        and not EMAIL_PATTERN.search(l)
        and "linkedin.com/in/" not in l.lower()
    ]

    full_name = ""
    headline = ""
    location = ""
    if safe_preamble:
        full_name = sanitize_text(safe_preamble[0])
        if len(safe_preamble) >= 2:
            headline_parts: list[str] = []
            for candidate in safe_preamble[1:]:
                if _looks_like_location(candidate):
                    location = sanitize_location(candidate)
                    continue
                headline_parts.append(sanitize_text(candidate))
            headline = " ".join(p for p in headline_parts if p).strip()

    summary_lines = [
        sanitize_text(l)
        for l in sections.get("summary", [])
        if l.strip() and not is_sensitive_line(l)
    ]
    summary = " ".join(summary_lines).strip()

    top_skills = [
        sanitize_text(l)
        for l in sections.get("top_skills", [])
        if l.strip() and not is_sensitive_line(l)
    ]

    certifications = [
        sanitize_text(l)
        for l in sections.get("certifications", [])
        if l.strip() and not is_sensitive_line(l)
    ]

    experiences = parse_experiences(sections.get("experience", []))
    education = parse_education(sections.get("education", []))
    languages = parse_languages(sections.get("languages", []), pdf_lang)

    return {
        "language": pdf_lang,
        "full_name": full_name,
        "headline": headline,
        "location": location,
        "email": email_match.group(0) if email_match else "",
        "links": {
            "linkedin": normalize_url(linkedin_match.group(0)) if linkedin_match else "",
            "github": normalize_url(github_match.group(0)) if github_match else "",
            "awsBuilder": normalize_url(aws_match.group(0)) if aws_match else "",
        },
        "summary": summary,
        "top_skills": top_skills,
        "experiences": experiences,
        "education": education,
        "certifications": certifications,
        "languages": languages,
    }


# ---------------------------------------------------------------------------
# Merge logic (preserving projects, pinned skills, bilingual structure)
# ---------------------------------------------------------------------------

def merge_skills_into_categories(
    categories: list[dict[str, Any]], incoming_skills: list[str]
) -> list[dict[str, Any]]:
    existing_lower = {
        skill.lower()
        for cat in categories
        for skill in cat.get("skills", [])
    }

    # Ensure pinned skills (Vue.js, Angular, LangGraph) are always preserved
    for cat in categories:
        pinned = PINNED_CATEGORY_SKILLS.get(cat.get("key", ""), [])
        for p in pinned:
            if p.lower() not in {s.lower() for s in cat.get("skills", [])}:
                cat.setdefault("skills", []).append(p)
                existing_lower.add(p.lower())

    for skill in incoming_skills:
        low = skill.lower()
        if not skill or low in existing_lower:
            continue
        for cat in categories:
            hints = SKILL_CATEGORY_HINTS.get(cat.get("key", ""), set())
            if low in hints:
                cat.setdefault("skills", []).append(skill)
                existing_lower.add(low)
                break

    return categories


def merge_certifications(
    existing: list[dict[str, Any]], incoming_titles: list[str]
) -> list[dict[str, Any]]:
    existing_titles = {c.get("title", "").lower() for c in existing}
    merged = list(existing)
    for title in incoming_titles:
        if title and title.lower() not in existing_titles:
            merged.append({"title": title})
            existing_titles.add(title.lower())
    return merged


def apply_extracted_data(
    profile_base: dict[str, Any],
    profile_data: dict[str, Any],
    extracted: dict[str, Any],
) -> tuple[dict[str, Any], dict[str, Any]]:
    # Update shared profileBase safely
    if extracted["full_name"] and len(extracted["full_name"].split()) >= 2:
        profile_base["fullName"] = extracted["full_name"]
    if extracted["email"]:
        profile_base["email"] = extracted["email"]
    for link_key in ("linkedin", "github", "awsBuilder"):
        if extracted["links"].get(link_key):
            profile_base.setdefault("links", {})[link_key] = extracted["links"][link_key]

    lang = extracted["language"]
    if lang not in profile_data:
        lang = "pt"

    locale = profile_data[lang]

    # Always keep required Top Skills highlights pinned in both locales
    for loc_key in ("pt", "en"):
        if loc_key in profile_data:
            profile_data[loc_key]["highlights"] = list(PINNED_TOP_SKILLS)
            profile_data[loc_key]["skillCategories"] = merge_skills_into_categories(
                profile_data[loc_key].get("skillCategories", []),
                extracted.get("top_skills", []),
            )

    if extracted["headline"]:
        locale.setdefault("hero", {})["headline"] = extracted["headline"]
    if extracted["location"]:
        locale["location"] = extracted["location"]
    if extracted["summary"]:
        locale["summary"] = extracted["summary"]
    if extracted["experiences"]:
        locale["experiences"] = extracted["experiences"]
    if extracted["education"]:
        locale["education"] = extracted["education"]
    if extracted["certifications"]:
        locale["certifications"] = merge_certifications(
            locale.get("certifications", []), extracted["certifications"]
        )
    if extracted["languages"]:
        locale["languages"] = extracted["languages"]

    return profile_base, profile_data


# ---------------------------------------------------------------------------
# README.md generator
# ---------------------------------------------------------------------------

def render_readme(profile_base: dict[str, Any], pt: dict[str, Any]) -> str:
    links = profile_base["links"]
    email = profile_base["email"]
    email_badge = email.replace("@", "%40")

    lines: list[str] = [
        f"# {profile_base['fullName']} — Portfólio",
        "",
        f"**{pt['hero']['headline']}**",
        "",
        pt["location"],
        "",
        f"[![LinkedIn](https://img.shields.io/badge/LinkedIn-cauekssouza-0A66C2?style=flat&logo=linkedin)]({links['linkedin']})",
        f"[![GitHub](https://img.shields.io/badge/GitHub-cauekssouza-181717?style=flat&logo=github)]({links['github']})",
        f"[![AWS Builder](https://img.shields.io/badge/AWS-Builder-FF9900?style=flat&logo=amazonaws)]({links['awsBuilder']})",
        f"[![Email](https://img.shields.io/badge/E--mail-{email_badge}-EA4335?style=flat&logo=gmail)](mailto:{email})",
        "",
        "---",
        "",
        "## Resumo Profissional",
        "",
        pt["summary"],
        "",
        "---",
        "",
        "## Competências Técnicas",
        "",
        f"- **Principais Destaques (Top Skills):** {', '.join(pt['highlights'])}",
    ]

    for category in pt["skillCategories"]:
        lines.append(f"- **{category['title']}:** {', '.join(category['skills'])}")

    lines.extend(["", "---", "", "## Experiência Profissional", ""])
    for exp in pt["experiences"]:
        lines.append(f"### {exp['company']} — {exp['role']}")
        meta_parts = [p for p in (exp.get("period", ""), exp.get("location", "")) if p]
        if meta_parts:
            lines.append(f"*{' • '.join(meta_parts)}*")
        lines.append("")
        for act in exp.get("activities", []):
            lines.append(f"- {act}")
        lines.append("")

    lines.extend(["---", "", "## Projetos em Destaque", ""])
    for proj in pt["projects"]:
        lines.append(f"### {proj['title']}")
        lines.append("")
        lines.append(proj["description"])
        repo_url = proj.get("repositoryUrl")
        stack = proj.get("stack", [])
        if repo_url or stack:
            lines.append("")
        if repo_url:
            display_url = re.sub(r"^https?://", "", repo_url)
            lines.append(f"- **Repositório:** [{display_url}]({repo_url})")
        if stack:
            lines.append(f"- **Stack:** {', '.join(stack)}")
        lines.append("")

    lines.extend(["---", "", "## Formação Acadêmica", ""])
    for edu in pt["education"]:
        lines.append(f"- **{edu['institution']}**")
        period_suffix = f" • *{edu['period']}*" if edu.get("period") else ""
        lines.append(f"  {edu['degree']}{period_suffix}")

    lines.extend(["", "---", "", "## Certificações & Cursos", ""])
    for cert in pt["certifications"]:
        parts = [cert["title"]]
        if cert.get("issuer"):
            parts.append(cert["issuer"])
        entry = " — ".join(parts)
        if cert.get("workload"):
            entry = f"{entry} ({cert['workload']})"
        lines.append(f"- {entry}")

    if pt.get("leadership"):
        lines.extend(["", "---", "", "## Liderança & Experiência Internacional", ""])
        for item in pt["leadership"]:
            if item.get("type") == "leadership":
                lines.append(f"- {item['title']} ({item['detail']})")
            else:
                lines.append(f"- {item['title']}: {item['detail']}")

    lines.extend(["", "---", "", "## Idiomas", ""])
    for lang in pt["languages"]:
        lines.append(f"- **{lang['name']}:** {lang['level']}")

    lines.extend(
        [
            "",
            "---",
            "",
            "## Contato & Links",
            "",
            f"- **E-mail:** [{email}](mailto:{email})",
            f"- **LinkedIn:** [{re.sub(r'^https?://(www\.)?', '', links['linkedin'])}]({links['linkedin']})",
            f"- **GitHub:** [{re.sub(r'^https?://(www\.)?', '', links['github'])}]({links['github']})",
            f"- **AWS Builder:** [{re.sub(r'^https?://(www\.)?', '', links['awsBuilder'])}]({links['awsBuilder']})",
            "",
            "---",
            "",
            "## Sobre este Projeto",
            "",
            "Aplicação web bilíngue (**PT | EN**, com persistência em `localStorage`) e animações suaves com suporte a `prefers-reduced-motion`, construída com:",
            "",
            "- **Vite**",
            "- **TypeScript**",
            "- **React**",
            "- **shadcn/ui**",
            "- **Tailwind CSS**",
            "",
            "### Executando localmente",
            "",
            "```bash",
            "npm install",
            "npm run dev",
            "```",
            "",
            "### Build e Lint",
            "",
            "```bash",
            "npm run lint",
            "npm run build",
            "```",
            "",
        ]
    )

    return "\n".join(lines)


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

def main() -> int:
    parser = argparse.ArgumentParser(
        description="Sync src/data/profile.ts and README.md from linkedin/Profile.pdf."
    )
    parser.add_argument(
        "--pdf",
        type=Path,
        default=DEFAULT_PDF_PATH,
        help="Path to the LinkedIn exported PDF (default: linkedin/Profile.pdf)",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Parse and validate without modifying src/data/profile.ts or README.md.",
    )
    args = parser.parse_args()

    try:
        pdf_text = read_pdf_text(args.pdf)
        extracted = extract_linkedin_profile(pdf_text)

        ts_content = PROFILE_TS_PATH.read_text(encoding="utf-8")
        header, profile_base, profile_data = parse_existing_profile_ts(ts_content)

        updated_base, updated_data = apply_extracted_data(
            profile_base, profile_data, extracted
        )

        new_profile_ts = render_profile_ts(header, updated_base, updated_data)
        new_readme = render_readme(updated_base, updated_data["pt"])

        # Final privacy gate before writing anything to disk
        assert_no_sensitive_data(new_profile_ts, "src/data/profile.ts")
        assert_no_sensitive_data(new_readme, "README.md")

        if args.dry_run:
            print(
                f"[dry-run] Successfully parsed {args.pdf} (detected language: {extracted['language']})."
            )
            return 0

        PROFILE_TS_PATH.write_text(new_profile_ts, encoding="utf-8")
        README_PATH.write_text(new_readme, encoding="utf-8")
        print(
            f"Synced src/data/profile.ts and README.md from {args.pdf} "
            f"(detected language: {extracted['language']})."
        )
        return 0
    except Exception as exc:
        print(f"Sync aborted (existing files were not modified): {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
