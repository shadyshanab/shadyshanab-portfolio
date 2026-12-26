import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { type LangProps, readParams } from "@/i18n/params";
import Error from "@/components/error";
import Wrapper from "@/layouts/Wrapper";

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { locale } = await readParams(params);
  return { title: getDictionary(locale).notFound.metaTitle, robots: { index: false, follow: true } };
}

const index = () => {
  return (
    <Wrapper>
      <Error />
    </Wrapper>
  );
};

export default index;
