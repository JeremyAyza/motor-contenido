import { Logo } from "@motor/ui";
import { Sfx, useClock, useCue } from "@motor/video";
import { LAB_COLORS, LabBox, SceneHeader, SpotStage } from "./lab-ui.tsx";

export function IndustriaCliScene() {
  const t = useClock();
  const cloudAt = useCue("cloud");
  const basesAt = useCue("bases");
  const navAt = useCue("navegadores");
  const toolsAt = useCue("tools");
  const linuxAt = useCue("Linux");
  const msAt = useCue("Microsoft");
  const googleAt = useCue("Google");
  const awsAt = useCue("Amazon");
  const cfAt = useCue("Cloudflare");
  const binarioAt = useCue("binario");
  const intAt = useCue("intérprete");
  const cliAt = useCue("CLI");

  const sectors = [
    { name: "CLOUD", at: 0.15, litAt: cloudAt },
    { name: "BASES", at: basesAt, litAt: basesAt },
    { name: "BROWSERS", at: navAt, litAt: navAt },
    { name: "DEV TOOLS", at: toolsAt, litAt: toolsAt },
  ];

  const logos = [
    { slug: "tux", label: "Linux", at: linuxAt },
    { slug: "windows", label: "Microsoft", at: msAt },
    { slug: "google", label: "Google", at: googleAt },
    { slug: "aws", label: "AWS", at: awsAt },
    { slug: "cloudflare", label: "Cloudflare", at: cfAt },
  ];

  return (
    <>
      <SceneHeader kicker="EN PRODUCCIÓN / 11" title="DE LINUX A LA NUBE" instant />
      <Sfx id="pop" at={linuxAt} volume={0.28} />
      <Sfx id="switch" at={binarioAt} volume={0.32} />

      <SpotStage>
        <div className="flex h-full w-full flex-col justify-center gap-4 pb-3 pt-1">
          {/* 4 infrastructure sectors staggered across 0..4 s */}
          <div className="grid grid-cols-2 gap-2">
            {sectors.map((s) => (
              <LabBox
                key={s.name}
                at={s.at}
                tone={t >= s.litAt ? "cyan" : "default"}
                className="px-2 py-1.5 text-center"
              >
                <span className="whitespace-nowrap font-mono text-[12px] font-bold text-ink">{s.name}</span>
              </LabBox>
            ))}
          </div>

          {/* 5 real ecosystem brands with official logos — avatar stays visible at bottom-left */}
          <div className="grid grid-cols-2 gap-2.5">
            {logos.map((b, idx) => (
              <LabBox
                key={b.slug}
                at={b.at}
                className={`flex items-center gap-2.5 px-3 py-2.5 ${idx === 4 ? "col-span-2 justify-center" : ""}`}
              >
                <Logo slug={b.slug} size={28} chip="#F5F3EC" ancla={false} />
                <span className="whitespace-nowrap font-sans text-[15px] font-bold text-ink">{b.label}</span>
              </LabBox>
            ))}
          </div>

          {/* Native CLI binary pipeline — fills down cleanly to ~740px and animates at intAt + cliAt */}
          {t >= binarioAt ? (
            <LabBox
              at={binarioAt}
              tone={t >= cliAt ? "accent" : "default"}
              className="flex flex-col gap-2 px-4 py-3"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-[#0F181B] px-2 py-0.5 font-mono text-[13px] text-muted">
                  main.rs
                </span>
                <span className="font-mono text-[14px]" style={{ color: LAB_COLORS.lime }}>
                  ──►
                </span>
                <span className="rounded bg-[#C3ED7B] px-2.5 py-0.5 font-mono text-[13px] font-black text-[#0F181B]">
                  BINARY
                </span>
              </div>
              <span
                className="text-center font-mono text-[12px] font-bold"
                style={{ color: t >= intAt ? LAB_COLORS.lime : LAB_COLORS.muted }}
              >
                {t >= cliAt
                  ? "CLI NATIVA · ARRANQUE INSTANTÁNEO ✓"
                  : t >= intAt
                    ? "SIN INTÉRPRETE · SIN VM"
                    : "EJECUTABLE NATIVO"}
              </span>
            </LabBox>
          ) : null}
        </div>
      </SpotStage>
    </>
  );
}
