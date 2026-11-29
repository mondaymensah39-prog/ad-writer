export default function ErrorBox({ error, onRetry }) {
  let message = "Something unexpected happened. Please try again.";

  if (error instanceof TypeError) {
    message = "We could not reach the internet. Check your connection and try again.";
  } else if (error?.name === "AIError") {
    message = error.message;
  }

  return (
    <div className="error">
      <p>{message}</p>
      <button onClick={onRetry}>Try again</button>
    </div>
  );
}