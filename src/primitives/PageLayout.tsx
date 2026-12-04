"use client";

import React from "react";
import { PageHeader, type PageHeaderProps } from "./PageHeader";

export interface PageLayoutProps extends Omit<PageHeaderProps, "subtitle"> {
  /** Secondary text rendered below the page title. */
  subtitle?: React.ReactNode;
  /** Alias for `subtitle` used across app-level pages. */
  description?: React.ReactNode;
  /** Optional class name for the outer page container. */
  className?: string;
  /** Optional class name forwarded to `PageHeader`. */
  headerClassName?: string;
  children?: React.ReactNode;
}

/**
 * Uniform page container combining `PageHeader` with a consistent vertical
 * content stack inside the Polaris light canvas.
 */
export function PageLayout({
  title,
  subtitle,
  description,
  backLabel,
  onBack,
  badge,
  actions,
  className = "",
  headerClassName = "",
  children,
}: PageLayoutProps) {
  return (
    <div className={`w-full space-y-4 ${className}`.trim()}>
      <PageHeader
        title={title}
        subtitle={subtitle ?? description}
        backLabel={backLabel}
        onBack={onBack}
        badge={badge}
        actions={actions}
        className={`mb-0 ${headerClassName}`.trim()}
      />
      {children}
    </div>
  );
}
