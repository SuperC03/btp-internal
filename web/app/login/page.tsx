import Image from 'next/image';
import { signIn } from '@/auth';
import { domine } from '@/font';

const LoginPage = () => {
  return (
    <div className="w-screen min-h-screen flex flex-row justify-center items-center">
      <main className="max-w-xl px-10 flex flex-col justify-center items-center">
        <Image
          className="my-4 object-cover max-w-3/4"
          src="/images/dragon_red.png"
          alt="Beta Theta Pi red dragon logo"
          width={1300}
          height={1300}
        />
        <h1 className={`text-6xl ${domine.className} text-center`}>
          Beta Theta Pi
        </h1>
        <h2 className="text-3xl">MIT Chapter</h2>
        <form
          className="mt-12 mb-2"
          action={async () => {
            'use server';
            await signIn('okta');
          }}
        >
          <button
            disabled={true}
            className="btn btn-wide btn-outline uppercase"
            type="submit"
          >
            Login with MIT Touchstone
          </button>
        </form>
        <div className="divider w-3/4 mx-auto">OR</div>
        <form
          className=""
          action={async () => {
            'use server';
            console.log('key input hit');
          }}
        >
          <div className="join">
            <div>
              <label className="input join-item">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
                  />
                </svg>
                <input type="text" className="grow" placeholder="App Key" />
              </label>
            </div>
            <button className="btn btn-neutral join-item">Go</button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default LoginPage;
