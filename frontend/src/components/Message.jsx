function Message({ message, sender }) {
  return (
    <div>
      <strong>{sender === "user" ? "You" : "AI"}:</strong>{" "}
      {message}
    </div>
  );
}

export default Message;