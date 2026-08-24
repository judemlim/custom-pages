"use server";

import { type KindePageEvent } from "@kinde/infrastructure";
import React from "react";
import { renderToString } from "react-dom/server.browser";
import { Header } from "../components/header";
import { Widget } from "../components/widget";
import { DefaultLayout } from "../layouts/default";
import { Root } from "../root";

type AuthPageOptions = {
  // Flavor text above the heading — Kinde doesn't supply this, so each route
  // sets its own. Everything else in the card comes from context.widget.content.
  eyebrow: string;
  // Only (login)/(register) show the sign-in <-> sign-up switch link.
  header?: "login" | "register";
};

export async function renderAuthPage(
  event: KindePageEvent,
  options: AuthPageOptions,
): Promise<string> {
  const { context, request } = event;
  const page = (
    <Root context={context} request={request}>
      <DefaultLayout>
        {options.header ? <Header page={options.header} /> : null}
        <Widget
          description={context.widget.content.description}
          eyebrow={options.eyebrow}
          heading={context.widget.content.heading}
          logoAlt={context.widget.content.logoAlt}
        />
      </DefaultLayout>
    </Root>
  );

  return renderToString(page);
}
