import type { ProjectSlug } from "../lib/projects";
import type { Dictionary } from "../i18n/config";
import { StatusDot } from "./status-dot";

export function ProjectPreview({ type, copy }: { type: ProjectSlug; copy: Dictionary["projectPreviews"] }) {
  if (type === "casanet") {
    return (
      <div className="system-preview screenshot-preview">
        <div className="preview-top"><i /><span>casanetcr.com</span><small>{copy.casanet.panel}</small></div>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export without image optimization */}
        <img src="/projects/casanet-home.jpg" alt={copy.casanet.aria} width={1440} height={900} loading="lazy" decoding="async" />
      </div>
    );
  }

  if (type === "ccss") {
    return (
      <div className="system-preview ccss-preview" role="img" aria-label={copy.ccss.aria}>
        <div className="preview-top"><i /><span>{copy.ccss.title}</span><small>{copy.ccss.requests}</small></div>
        <div className="ccss-layout">
          <div className="ccss-summary"><span><b>24</b><small>{copy.ccss.pending}</small></span><span><b>86%</b><small>{copy.ccss.resolved}</small></span></div>
          <div className="request-table"><header><span>{copy.ccss.request}</span><span>{copy.ccss.status}</span><span>{copy.ccss.date}</span></header><p><b>#1048</b><i className="pending">{copy.ccss.pendingOne}</i><small>{copy.ccss.today}</small></p><p><b>#1047</b><i className="done">{copy.ccss.assigned}</i><small>{copy.ccss.yesterday}</small></p><p><b>#1046</b><i className="done">{copy.ccss.assigned}</i><small>12 Jul</small></p></div>
        </div>
      </div>
    );
  }

  return (
    <div className="system-preview transfer-preview" role="img" aria-label={copy.transfer.aria}>
      <div className="preview-top"><i /><span>Transfer API</span><small>{copy.transfer.secure}</small></div>
      <div className="transfer-layout">
        <div className="phone-shell" inert><span>{copy.transfer.transfer}</span><label>{copy.transfer.destination}<i /></label><label>{copy.transfer.amount}<i className="short" /></label><button type="button">{copy.transfer.confirm}</button></div>
        <div className="api-trace"><p><i /> POST /transfers</p><p><i /> {copy.transfer.validating}</p><p><i /> {copy.transfer.authorized}</p><p className="success"><StatusDot size="xs" /> {copy.transfer.registered}</p></div>
      </div>
    </div>
  );
}
