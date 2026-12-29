import { ViewTransition } from "react";

/** The soft change from one page to the next. An outfit's photo still travels on its own. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
