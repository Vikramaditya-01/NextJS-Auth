type ProfilePageProps = {
  params: Promise<{ id: string }>;
};

export default async function UserProfile({ params }: ProfilePageProps) {
  const { id } = await params;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 via-white to-slate-50 px-4 py-10">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Profile</h1>
        <p className="mt-4 text-lg text-slate-700">
          This is the profile page.
          <span className="ml-2 inline-block rounded-lg bg-amber-200 px-2.5 py-1 text-base font-medium text-amber-900">
            {id}
          </span>
        </p>
      </div>
    </div>
  );
}
