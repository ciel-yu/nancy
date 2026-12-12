import { PracticeView } from '@/components/PracticeView'
import { ResultsView } from '@/components/ResultsView'
import { SetupForm } from '@/components/SetupForm'
import { useDrillSession } from '@/hooks/useDrillSession'

export default function App() {
  const session = useDrillSession()

  return (
    <main className="min-h-svh px-4 py-8 sm:px-6 sm:py-10">
      {session.screen === 'setup' && (
        <SetupForm
          config={session.config}
          onChange={session.updateConfig}
          onStart={session.start}
        />
      )}

      {session.screen === 'practice' && (
        <PracticeView
          config={session.config}
          problems={session.problems}
          answers={session.answers}
          focusIndex={session.focusIndex}
          filledCount={session.filledCount}
          elapsedLabel={session.elapsedLabel}
          onAnswer={session.setAnswer}
          onFocusIndex={session.setFocusIndex}
          onSubmit={session.submit}
          onAbort={session.restart}
        />
      )}

      {session.screen === 'results' && session.graded && (
        <ResultsView
          graded={session.graded}
          elapsedLabel={session.elapsedLabel}
          onRetry={session.retrySameSettings}
          onRestart={session.restart}
        />
      )}
    </main>
  )
}
