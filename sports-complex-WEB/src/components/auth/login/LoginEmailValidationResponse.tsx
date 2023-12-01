const LoginEmailValidationResponse = () => {
    return (
        <>
            <div className={"text-wrap"}>
                To use our services, you must verify your email address. To do
                so, click on the link you received by email during registration.
                Or you can resend the verification link below.
            </div>

            <button className="bg-accent-primary-hoverable mt-3">
                Resend Verification Link
            </button>
        </>
    );
};

export default LoginEmailValidationResponse;
