export default function Intro() {
  return (
    <article class="max-w-2xl mx-auto mt-12 px-4 lg:px-0">
      <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
        Noti<span class="text-blue-600">Fire</span>
      </h1>
      <p class="mt-6 text-lg text-gray-600 leading-relaxed">
        NotiFire is a simple notification service that allows you to send
        notifications to your browser using curl, Deno, Node.js, or any other
        language that can make a POST request.
      </p>
      <p class="mt-4 text-lg text-gray-600 leading-relaxed">
        To get started, click the register button below to receive your unique
        Key ID. Then, copy the CURL command and run it in your terminal to send
        yourself a notification.
      </p>
    </article>
  );
}
