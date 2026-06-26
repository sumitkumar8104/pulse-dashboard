import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignInForm from "../../components/auth/SignInForm";

export default function SignIn() {
  return (
    <>
      <PageMeta
        title="Pulse SignIn — Admin & CRM Dashboard"
        description="Pulse — modern admin and CRM dashboard built with React and Tailwind CSS"
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
