export function getStatusTextColor(status: string): string {
  switch (status) {
    case "active":
    case "polling":
      return "text-fg-success";
    case "stopped":
      return "text-fg-danger";
    case "expired":
      return "text-fg-warn";
    case "error":
      return "text-fg-danger";
    default:
      return "text-fg-muted";
  }
}

export function getStatusDotColor(status: string): string {
  switch (status) {
    case "active":
    case "polling":
      return "bg-fill-success";
    case "stopped":
      return "bg-fill-danger";
    case "expired":
      return "bg-fill-warn";
    case "error":
      return "bg-fill-danger-strong";
    default:
      return "bg-fill-neutral";
  }
}

export function getProtocolClass(protocol: string): string {
  switch (protocol) {
    case "dns":
      return "text-category-amber-fg";
    case "http":
    case "https":
      return "text-category-fern-fg";
    case "smtp":
    case "smtps":
      return "text-category-azure-fg";
    case "ftp":
    case "ftps":
      return "text-category-lime-fg";
    case "ldap":
      return "text-category-violet-fg";
    case "smb":
      return "text-category-rust-fg";
    default:
      return "text-fg-muted";
  }
}

export function formatTimestamp(ts: string): string {
  try {
    return new Date(ts).toLocaleTimeString();
  } catch {
    return ts;
  }
}
