import Error from "@/components/error";
import Wrapper from "@/layouts/Wrapper";



export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};
const index = () => {
  return (
    <Wrapper>
      <Error />
    </Wrapper>
  );
};

export default index;
