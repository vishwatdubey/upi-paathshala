export default function WelcomePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-8">
      <div className="flex flex-1 flex-col justify-center text-center">
        <h1 className="text-5xl leading-tight font-extrabold text-brand">
          UPI पाठशाला
        </h1>
        <p className="mt-6 text-2xl leading-relaxed">
          नकली पैसों से UPI चलाना सीखें, आराम से और बिना डर के।
        </p>
      </div>

      {/* Does nothing yet: the first task is a later step. */}
      <button
        type="button"
        className="min-h-20 w-full rounded-2xl bg-brand px-6 py-4 text-3xl font-extrabold text-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand active:bg-brand-dark"
      >
        शुरू करें
      </button>
    </main>
  );
}
