export default function Footer({ ownerName = 'He play' }) {
  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-blue-900/50 py-5 px-6">
      <div className="max-w-7xl mx-auto text-center text-xs sm:text-sm text-slate-500 dark:text-blue-200/70">
        <p> {ownerName} One</p>
      </div>
    </footer>
  );
}