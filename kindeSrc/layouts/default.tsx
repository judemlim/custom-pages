"use server";

import React from "react";
import { Footer } from "../components/footer";
import { Starfield } from "../components/starfield";

type DefaultLayoutProps = {
  children: React.ReactNode;
};

export const DefaultLayout = ({
  children,
}: DefaultLayoutProps): React.JSX.Element => (
  <div className="space-page">
    <Starfield />
    <div className="auth-shell">
      {children}
      <Footer />
    </div>
  </div>
);
