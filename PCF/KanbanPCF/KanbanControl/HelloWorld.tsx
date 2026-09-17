import * as React from "react";

export interface HelloWorldProps {
  name: string;
}

export const HelloWorld = ({ name }: HelloWorldProps): JSX.Element => {
  return <div>{name}</div>;
};