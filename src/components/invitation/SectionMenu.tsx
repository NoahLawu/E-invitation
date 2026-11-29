"use client";

const edge = "right-[max(1rem,calc(50%-215px+1rem))]";

export type SectionMenuItem = {
  index: number;
  label: string;
};

export function SectionMenu({
  items,
  current,
  open,
  visible = true,
  onOpen,
  onClose,
  onSelect,
}: {
  items: SectionMenuItem[];
  current: number;
  open: boolean;
  visible?: boolean;
  onOpen: () => void;
  onClose: () => void;
  onSelect: (index: number) => void;
}) {
  if (!visible) {
    return null;
  }
  return (
    <>
      {open ? (
        <div className="fixed inset-y-0 left-1/2 z-40 flex w-full max-w-[430px] -translate-x-1/2 flex-col bg-[#3f3a34]/55 px-8 pt-24 pb-10 text-white backdrop-blur-md">
          <ul className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain">
            {items.map((item) => {
              const selected = item.index === current;
              return (
                <li key={`${item.index}-${item.label}`}>
                  <button
                    type="button"
                    onClick={() => onSelect(item.index)}
                    className={`font-display text-left text-3xl leading-none ${
                      selected ? "text-white" : "text-white/75"
                    }`}
                  >
                    <span
                      className={`mr-3 inline-block h-px w-6 align-middle ${
                        selected ? "bg-white" : "bg-transparent"
                      }`}
                    />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
      <button
        type="button"
        aria-label={open ? "Close sections" : "Open sections"}
        onClick={open ? onClose : onOpen}
        className={`fixed top-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/25 text-white shadow-sm backdrop-blur-md ${edge}`}
      >
        {open ? <CloseMark /> : <MenuMark />}
      </button>
    </>
  );
}

function MenuMark() {
  return (
    <span className="flex w-5 flex-col gap-1.5" aria-hidden>
      <span className="h-[2px] w-full rounded-full bg-white" />
      <span className="h-[2px] w-full rounded-full bg-white" />
      <span className="h-[2px] w-full rounded-full bg-white" />
    </span>
  );
}

function CloseMark() {
  return (
    <span className="relative h-4 w-4" aria-hidden>
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 rotate-45 bg-white" />
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 -rotate-45 bg-white" />
    </span>
  );
}
