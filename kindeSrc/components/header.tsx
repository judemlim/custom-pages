"use server";

import { getKindeLoginUrl, getKindeRegisterUrl } from "@kinde/infrastructure";
import React from "react";

type HeaderProps = {
  page: "login" | "register";
};

export const Header = ({ page }: HeaderProps): React.JSX.Element => (
  <div className="mission-header">
    <span className="eyebrow" style={{ margin: 0 }}>
      Mission Control
    </span>
    {page === "login" ? (
      <a
        className="kinde-text-link"
        data-kinde-text-link="true"
        href={getKindeRegisterUrl()}
      >
        New crew? Sign up
      </a>
    ) : (
      <a
        className="kinde-text-link"
        data-kinde-text-link="true"
        href={getKindeLoginUrl()}
      >
        Already have access? Sign in
      </a>
    )}
  </div>
);
