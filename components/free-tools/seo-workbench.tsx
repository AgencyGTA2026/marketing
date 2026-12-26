"use client";

import { useState } from "react";
import { Copy, RotateCcw } from "lucide-react";
import {
  analyzeText,
  campaignKeys,
  campaignUrl,
  metaTags,
  schemaScript,
  webUrl,
  type Fields,
} from "@/lib/seo-tools";
import type { SeoTool } from "@/lib/data/seo-tools";
import { trackClientEvent } from "@/lib/analytics";

type Slug = SeoTool["slug"];
type Field = {
  id: string;
  label: string;
  example: string;
  optional?: boolean;
  rows?: number;
  local?: boolean;
};

const urlField = { id: "url", label: "Page URL", example: "https://example.com/services" };
const fields: Record<Slug, Field[]> = {
  "meta-description-checker": [
    { ...urlField, optional: true },
    { id: "title", label: "Page title", example: "Garden Design in Toronto | Pine & Clover" },
    {
      id: "description",
      label: "Meta description",
      rows: 5,
      example:
        "Explore native planting plans for small Toronto gardens. See recent projects, compare design packages and request a consultation.",
    },
  ],
  "utm-builder": [
    urlField,
    { id: "source", label: "Campaign source", example: "newsletter" },
    { id: "medium", label: "Campaign medium", example: "email" },
    { id: "campaign", label: "Campaign name", example: "spring_launch" },
    { id: "term", label: "Campaign term", example: "garden_design", optional: true },
    { id: "content", label: "Campaign content", example: "header_link", optional: true },
  ],
  "schema-markup-generator": [
    { id: "type", label: "Schema type", example: "LocalBusiness" },
    { id: "name", label: "Business name", example: "Pine & Clover" },
    { ...urlField, label: "Website URL", example: "https://example.com/" },
    { id: "phone", label: "Phone", example: "+1 416 555 0148", optional: true },
    { id: "street", label: "Street address", example: "123 Example Street", local: true },
    { id: "city", label: "City", example: "Toronto", local: true },
    { id: "region", label: "Province or state", example: "ON", optional: true, local: true },
    { id: "postal", label: "Postal or ZIP code", example: "M5V 1A1", optional: true, local: true },
    { id: "country", label: "Country", example: "CA", local: true },
  ],
  "keyword-density-checker": [
    { id: "query", label: "Keyword or phrase", example: "garden design", optional: true },
    {
      id: "text",
      label: "Page text",
      rows: 10,
      example:
        "Garden design starts with the light, soil and size of your space. Our Toronto garden design team builds a planting plan for your yard.",
    },
  ],
};

function resultFor(slug: Slug, values: Fields) {
  switch (slug) {
    case "utm-builder": {
      const output = campaignUrl(values);
      return {
        title: "Campaign URL",
        copyLabel: "URL",
        output,
        hint: "Enter a URL, source, medium and campaign name.",
        preview: output && (
          <dl>
            {campaignKeys.map(
              (key) =>
                values[key].trim() && (
                  <div key={key}>
                    <dt>utm_{key}</dt>
                    <dd>{values[key].trim()}</dd>
                  </div>
                ),
            )}
          </dl>
        ),
      };
    }
    case "schema-markup-generator":
      return {
        title: "JSON-LD script",
        copyLabel: "JSON-LD",
        output: schemaScript(values),
        hint: "Fill in the required business details to generate your script.",
        preview: null,
      };
    case "meta-description-checker": {
      const title = values.title.trim(),
        description = values.description.trim();
      const url = webUrl(values.url);
      return {
        title: "Search preview",
        copyLabel: "HTML",
        output: metaTags(title, description),
        hint: "Enter a title or description to generate HTML.",
        preview: (
          <>
            <div className="snippet">
              <small>{url ? url.hostname + url.pathname : "example.com"}</small>
              <strong>{title || "Your page title"}</strong>
              <p>{description || "Your description will appear here."}</p>
            </div>
            <p aria-live="polite">
              Title · {Array.from(title).length} characters
              <br />
              Description · {Array.from(description).length} characters
            </p>
            <p>Check the first few words on a phone. Long lines may be cut short in search results.</p>
          </>
        ),
      };
    }
    case "keyword-density-checker": {
      const { total, matches, density, frequent, hasPhrase } = analyzeText(values.text, values.query);
      const summary = [`${total} ${total === 1 ? "word" : "words"}`];
      if (hasPhrase)
        summary.push(
          `${matches} ${matches === 1 ? "match" : "matches"} for “${values.query.trim()}”`,
          `${density.toFixed(2)}% density`,
        );
      return {
        title: "Word frequency",
        copyLabel: "report",
        hint: "Paste text to see the most frequent words.",
        output: total
          ? [...summary, ...frequent.map(([word, count]) => word + " · " + count)].join("\n")
          : "",
        preview: total > 0 && (
          <>
            <p aria-live="polite">{summary.join(" · ")}</p>
            <dl>
              {frequent.map(([word, count]) => (
                <div key={word}>
                  <dt>{word}</dt>
                  <dd>
                    {count} · {((100 * count) / total).toFixed(2)}%
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ),
      };
    }
  }
}

export function SeoWorkbench({ slug }: { slug: Slug }) {
  const config = fields[slug];
  const initial = (example = false): Fields =>
    Object.fromEntries(config.map((f) => [f.id, example || f.id === "type" ? f.example : ""]));
  const [values, setValues] = useState(() => initial());
  const [notice, setNotice] = useState("");
  const { title, output, hint, preview, copyLabel } = resultFor(slug, values);
  const empty = config.every((field) => field.id === "type" || !values[field.id]);
  const sample =
    empty && slug !== "meta-description-checker"
      ? resultFor(slug, { ...initial(true), type: values.type })
      : null;
  function update(next: Fields) {
    setValues(next);
    setNotice("");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(output);
      setNotice("Copied to clipboard.");
      trackClientEvent("free_tool_copy", { tool: slug });
    } catch {
      setNotice("Clipboard access is unavailable. Select the result to copy it manually.");
    }
  }

  return (
    <section className="tool-workspace wrap" aria-label={title}>
      <div className="tool-input-panel">
        <div className="tool-panel-heading">
          <span>YOUR INPUT</span>
          <h2>{slug === "keyword-density-checker" ? "Check your draft" : "Enter your details"}</h2>
          <p>Your entries stay in this browser.</p>
        </div>
        <div className="input-actions">
          <button onClick={() => update(initial(true))}>Try an example</button>
          <button onClick={() => update(initial())}>
            <RotateCcw size={15} aria-hidden="true" />
            Clear
          </button>
        </div>
        <div className="tool-field-grid">
          {config
            .filter((f) => !f.local || values.type === "LocalBusiness")
            .map(({ id, label, example, optional, rows }) => {
              const invalid = id === "url" && !!values.url.trim() && !webUrl(values.url);
              const props = {
                id: "seo-" + id,
                value: values[id],
                required: !optional,
                onChange: (
                  event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
                ) => update({ ...values, [id]: event.target.value }),
              };
              return (
                <div
                  className={`tool-field ${["text", "title", "description", "query", "url", "campaign", "street", "phone"].includes(id) ? "tool-field-wide" : ""}`}
                  key={id}
                >
                  <label htmlFor={props.id}>
                    {label}
                    {optional ? " (optional)" : ""}
                  </label>
                  {id === "type" ? (
                    <select {...props}>
                      <option>LocalBusiness</option>
                      <option>Organization</option>
                    </select>
                  ) : rows ? (
                    <textarea
                      {...props}
                      placeholder={example}
                      rows={rows}
                      maxLength={id === "text" ? 100000 : 2000}
                    />
                  ) : (
                    <input
                      {...props}
                      type={id === "url" ? "url" : "text"}
                      placeholder={example}
                      maxLength={id === "url" ? 4096 : 250}
                      aria-invalid={invalid}
                      aria-describedby={invalid ? "url-error" : undefined}
                    />
                  )}
                  {invalid && (
                    <small id="url-error" role="alert">
                      Enter a full http:// or https:// address without login details.
                    </small>
                  )}
                </div>
              );
            })}
        </div>
      </div>
      <div className="tool-result-panel">
        <div className="tool-panel-heading tool-panel-heading-dark">
          <span>LIVE RESULT</span>
          <h2>{title}</h2>
        </div>
        {sample && (
          <div className="example-output">
            <p>Example output</p>
            <pre>{sample.output}</pre>
          </div>
        )}
        {preview}
        {!output ? (
          <p>{hint}</p>
        ) : (
          <>
            {slug !== "keyword-density-checker" && (
              <pre tabIndex={0}>
                <code>{output}</code>
              </pre>
            )}
            <button className="tool-copy-button" onClick={copy}>
              <Copy size={18} aria-hidden="true" />
              Copy {copyLabel}
            </button>
          </>
        )}
        <p role="status">{notice}</p>
      </div>
    </section>
  );
}
