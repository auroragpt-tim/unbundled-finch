import { useLayoutEffect, useState, type ReactNode } from "react";
import "./theme-preview.css";

const palettes = [
  { id: "hybrid", name: "Botanical–Electric Hybrid (recommended)", description: "Evergreen, warm ivory and a restrained citron highlight.", colors: ["#163D35", "#216A54", "#D4ED75", "#F6F5ED", "#172923"] },
  { id: "botanical", name: "Botanical Intelligence", description: "Forest green, jade and soft sage.", colors: ["#193D35", "#408575", "#C5D8B6", "#F5F3EB", "#172724"] },
  { id: "atlantic", name: "Modern Atlantic", description: "Deep ocean blue, teal and sea glass.", colors: ["#142D42", "#287D91", "#8ACAC5", "#F2F5F6", "#19232D"] },
  { id: "desert", name: "Desert Modern", description: "Slate, terracotta and warm sandstone.", colors: ["#293E43", "#BF704C", "#E5B88B", "#F8F1E6", "#242724"] },
  { id: "electric", name: "Finch Electric", description: "Graphite, vivid citron and cool sage.", colors: ["#202B29", "#C9E66B", "#7B9589", "#F3F4EE", "#111916"] },
  { id: "original", name: "Original palette", description: "The existing cream-and-black editorial identity.", colors: ["#171717", "#111111", "#D8D3CA", "#FAF8F2", "#5B5852"] },
] as const;

type Palette = typeof palettes[number]["id"];

export default function ThemePreview({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Palette>("hybrid");
  const palette = palettes.find((item) => item.id === selected)!;

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (selected === "original") delete root.dataset.ufPalette;
    else root.dataset.ufPalette = selected;
    return () => { delete root.dataset.ufPalette; };
  }, [selected]);

  return <>
    <aside className="uf-preview-bar" aria-label="Local color theme preview">
      <div className="uf-preview-inner">
        <div className="uf-preview-title">
          <strong>Color studio</strong>
          <span>Local preview · not published</span>
        </div>
        <div className="uf-preview-control">
          <label htmlFor="uf-preview-palette">Website palette</label>
          <select id="uf-preview-palette" value={selected}
            onChange={(event) => {
              const next = palettes.find((item) => item.id === event.target.value);
              if (next) setSelected(next.id);
            }}>
            {palettes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
        <div className="uf-preview-samples">
          <div className="uf-preview-swatches" aria-hidden="true">
            {palette.colors.map((color) => <span key={color} style={{ backgroundColor: color }} />)}
          </div>
          <span className="uf-preview-description" aria-live="polite">{palette.description}</span>
        </div>
        <button type="button" className="uf-preview-reset" onClick={() => setSelected("original")}>Compare original</button>
      </div>
    </aside>
    {children}
  </>;
}
