"use client";

import { useEffect, useState } from "react";

type OptionRow = { id: string; label: string; price: number };
type AddOnRow = { id: string; label: string; price: number };

export function ServiceFormModal({
  service,
  onClose,
  onSave,
}: {
  service: any | null;
  onClose: () => void;
  onSave: () => void;
}) {
  const parseArray = (val: any): any[] => {
    try {
      if (Array.isArray(val)) return val;
      return JSON.parse(val || "[]");
    } catch {
      return [];
    }
  };

  const parsedOptions = parseArray(service?.options);
  const fallbackPrice =
    Number(service?.basePrice) > 0
      ? Number(service.basePrice)
      : parsedOptions[0]?.price || 0;

  const [title, setTitle] = useState(service?.title || "");
  const [category, setCategory] = useState(service?.category || "Studio");
  const [basePrice, setBasePrice] = useState<number>(fallbackPrice);
  const [note, setNote] = useState(service?.note || "");
  const [options, setOptions] = useState<OptionRow[]>(parsedOptions);
  const [addOns, setAddOns] = useState<AddOnRow[]>(parseArray(service?.addOns));
  const [duration, setDuration] = useState<number>(Number(service?.duration) || 120);
  const [blocksSlot, setBlocksSlot] = useState<number>(
    service?.blocksSlot === 0 || service?.category === "Training" ? 0 : 1
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (category === "Training") {
      setBlocksSlot(0);
      setDuration(0);
    } else {
      if (blocksSlot === 0) setBlocksSlot(1);
      if (duration === 0) setDuration(120);
    }
  }, [category]);

  const addOption = () =>
    setOptions([...options, { id: `opt-${Date.now()}`, label: "", price: 0 }]);

  const updateOption = (i: number, field: keyof OptionRow, value: any) => {
    const copy = [...options];
    copy[i] = { ...copy[i], [field]: field === "price" ? Number(value) : value };
    setOptions(copy);
  };

  const removeOption = (i: number) =>
    setOptions(options.filter((_, idx) => idx !== i));

  const addAddOn = () =>
    setAddOns([...addOns, { id: `add-${Date.now()}`, label: "", price: 0 }]);

  const updateAddOn = (i: number, field: keyof AddOnRow, value: any) => {
    const copy = [...addOns];
    copy[i] = { ...copy[i], [field]: field === "price" ? Number(value) : value };
    setAddOns(copy);
  };

  const removeAddOn = (i: number) =>
    setAddOns(addOns.filter((_, idx) => idx !== i));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const numericBase =
      Number(basePrice) > 0 ? Number(basePrice) : Number(options[0]?.price) || 0;

    try {
      await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: service?.id,
          title,
          category,
          basePrice: numericBase,
          priceLabel:
            numericBase > 0 ? `₦${numericBase.toLocaleString()}` : "On request",
          note,
          options,
          addOns,
          inStock: 1,
          duration,
          blocksSlot,
        }),
      });
      onSave();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-md bg-cream text-maple-900 border border-maple-900/15 p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-maple-900/50 hover:text-rust-500"
        >
          ✕
        </button>
        <p className="font-brand text-[10px] uppercase tracking-[0.28em] text-rust-500 font-semibold mb-1">
          {service ? "Edit Service" : "New Service"}
        </p>
        <h2 className="font-serif text-[28px] font-medium mb-6">
          {service ? "Update Service" : "Add Service"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-1">
              Service Title
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md bg-background border border-maple-900/20 px-3 py-2 font-sans text-[14px] focus:border-rust-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-md bg-background border border-maple-900/20 px-3 py-2 font-sans text-[14px] outline-none focus:border-rust-500"
            >
              <option value="Studio">Studio</option>
              <option value="Home Service">Home Service</option>
              <option value="Bridal">Bridal</option>
              <option value="Training">Training</option>
            </select>
          </div>

          <div>
            <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-1">
              Base Price (₦)
            </label>
            <input
              type="number"
              value={basePrice}
              onChange={(e) => setBasePrice(Number(e.target.value))}
              className="w-full rounded-md bg-background border border-maple-900/20 px-3 py-2 font-sans text-[14px] focus:border-rust-500 outline-none"
            />
          </div>

          {category !== "Training" && (
            <>
              <div>
                <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-1">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full rounded-md bg-background border border-maple-900/20 px-3 py-2 font-sans text-[14px] focus:border-rust-500 outline-none"
                />
                <p className="mt-1 font-sans text-[11px] text-maple-900/50">
                  Studio/Home = 120 · White/Trad Bridal = 300 · All-Inclusive = 600
                </p>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blocksSlot === 1}
                  onChange={(e) => setBlocksSlot(e.target.checked ? 1 : 0)}
                  className="accent-rust-500"
                />
                <span className="font-sans text-[13px] text-maple-900/80">
                  Blocks calendar slot when booked
                </span>
              </label>
            </>
          )}

          {category === "Training" && (
            <p className="font-sans text-[12px] text-maple-900/60 rounded-md bg-khaki-100 border border-maple-900/10 px-3 py-2">
              Training does not block appointment slots.
            </p>
          )}

          <div>
            <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60 mb-1">
              Note (optional)
            </label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-md bg-background border border-maple-900/20 px-3 py-2 font-sans text-[14px] focus:border-rust-500 outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60">
                Variants / Options
              </label>
              <button
                type="button"
                onClick={addOption}
                className="font-brand text-[9px] font-bold uppercase tracking-wider text-rust-500"
              >
                + Add Option
              </button>
            </div>
            {options.map((opt, i) => (
              <div key={opt.id} className="flex gap-2 mb-2">
                <input
                  placeholder="Label (e.g. 1 Month)"
                  value={opt.label}
                  onChange={(e) => updateOption(i, "label", e.target.value)}
                  className="flex-1 rounded-md bg-background border border-maple-900/20 px-2 py-1.5 text-[13px]"
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={opt.price}
                  onChange={(e) => updateOption(i, "price", e.target.value)}
                  className="w-24 rounded-md bg-background border border-maple-900/20 px-2 py-1.5 text-[13px]"
                />
                <button
                  type="button"
                  onClick={() => removeOption(i)}
                  className="text-red-500 text-[12px] px-2"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block font-brand text-[9px] uppercase tracking-[0.2em] text-maple-900/60">
                Add-ons
              </label>
              <button
                type="button"
                onClick={addAddOn}
                className="font-brand text-[9px] font-bold uppercase tracking-wider text-rust-500"
              >
                + Add Add-on
              </button>
            </div>
            {addOns.map((a, i) => (
              <div key={a.id} className="flex gap-2 mb-2">
                <input
                  placeholder="Label (e.g. Gele Tying)"
                  value={a.label}
                  onChange={(e) => updateAddOn(i, "label", e.target.value)}
                  className="flex-1 rounded-md bg-background border border-maple-900/20 px-2 py-1.5 text-[13px]"
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={a.price}
                  onChange={(e) => updateAddOn(i, "price", e.target.value)}
                  className="w-24 rounded-md bg-background border border-maple-900/20 px-2 py-1.5 text-[13px]"
                />
                <button
                  type="button"
                  onClick={() => removeAddOn(i)}
                  className="text-red-500 text-[12px] px-2"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-3 w-full rounded-md bg-rust-500 py-3 font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-cream hover:bg-rust-700 transition-colors disabled:opacity-40"
          >
            {saving ? "Saving..." : "Save Service"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ServiceFormModal;
