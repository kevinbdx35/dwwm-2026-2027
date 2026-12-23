// @ts-check
// Exercise "fo1c-poser-une-question" (palier 1, training: the instructions only) — ask the museum a question.
// Run: npx vitest run fo1c-poser-une-question.test.jsx
// See it: npx vite fo1c-poser-une-question   (add ?erreur to the address to see the failure)
//
// Write the component QuestionForm, with a comment above each line you write.
// Props, documented in JSDoc (@typedef QuestionFormProps, then @param {QuestionFormProps} props):
//   onAsk ((question: string) => Promise<unknown>): sends the question to the server.
// The component returns a form (className "carte") with:
//   <label htmlFor="question">Votre question</label>
//   <input id="question" />          CONTROLLED: its value comes from a state, each keystroke updates it
//   <button type="submit">Envoyer</button>
// On submit (onSubmit on the form):
//   - no page reload (preventDefault);
//   - an empty question (after trim): the message "Indiquez votre question.", in a paragraph with
//     id="question-error" and className="erreur"; the field gets aria-invalid and aria-describedby;
//     onAsk is not called;
//   - otherwise: await onAsk(question without the spaces around it); during the sending, the button is
//     disabled and shows "Envoi en cours...";
//   - success: <p role="status">Question envoyée.</p>, and the field is emptied;
//   - failure: console.error(error), then <p role="alert">L'envoi a échoué. Réessayez.</p>.

export function QuestionForm(props) {
  return <p>A faire ({typeof props.onAsk})</p>;
}
