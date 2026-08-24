"use server";

import React from "react";

export const Starfield = (): React.JSX.Element => (
  <>
    <div aria-hidden="true" className="planet" />
    <div aria-hidden="true" className="starfield starfield-far" />
    <div aria-hidden="true" className="starfield starfield-near" />
  </>
);
