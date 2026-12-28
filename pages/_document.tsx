// pages/_document.tsx

import React from "react";
import Document, {
  Html,
  Head,
  Main,
  NextScript,
  DocumentContext,
} from "next/document";
import { CssBaseline } from "@nextui-org/react";

type DocumentProps = {
  pathname?: string;
};

class MyDocument extends Document<DocumentProps> {
  static async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx);
    return {
      ...initialProps,
      pathname: ctx.pathname,
      styles: React.Children.toArray([initialProps.styles]),
    };
  }

  render() {
    const lang = this.props.pathname === "/mx" ? "es-MX" : "en";

    return (
      <Html lang={lang}>
        <Head>
          <link rel="icon" href="/arc-favicon.svg" type="image/svg+xml" />
          <link rel="icon" href="/arc_favicon.png" />
          {CssBaseline.flush()}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
