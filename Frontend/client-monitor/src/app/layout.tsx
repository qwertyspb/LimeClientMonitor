import { Providers } from "@/components/ui/providers";
import Protected from "@/components/ui/protected";
import { backgroundColor } from "@/constants/design/common-design-constants";
import { Theme } from "@chakra-ui/react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Theme appearance="dark" background={backgroundColor}>
            <Protected>{children}</Protected>
          </Theme>
        </Providers>
      </body>
    </html>
  );
}
