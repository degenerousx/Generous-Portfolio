import { PageFooter } from "@/components/footers";
import { Header } from "@/components/header";
import { ButtonLink, Label } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Header look="page" current="" />
      <main id="main" className="wrap flex min-h-[60vh] flex-col justify-center gap-[17px] py-[48px]">
        <Label>{"ERROR  /  404"}</Label>
        <h1 className="enter enter-heading display text-[44px]/[46px] tab:text-[60px]/[62px]">This page doesn’t exist.</h1>
        <ButtonLink href="/" look="solid">
          Go to Home
        </ButtonLink>
      </main>
      <PageFooter />
    </>
  );
}
