"use server";

import { getKindeWidget } from "@kinde/infrastructure";
import React from "react";
import { DynamicLogo } from "./logo";

type WidgetProps = {
  eyebrow: string;
  heading: string;
  description: string;
  logoAlt: string;
};

export const Widget = ({
  eyebrow,
  heading,
  description,
  logoAlt,
}: WidgetProps): React.JSX.Element => {
  return (
    <div className="auth-card">
      <div className="auth-card-inner">
        <DynamicLogo alt={logoAlt} />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="auth-heading">{heading}</h1>
        <p className="auth-description">{description}</p>
        {getKindeWidget()}
      </div>
    </div>
  );
};
