const documents = [
  {
    id: 1,
    text: `
Java is an object-oriented programming language.
It was designed to be platform independent using the Java Virtual Machine.
Java supports important object-oriented programming concepts such as inheritance,
encapsulation, polymorphism, and abstraction.
Inheritance allows one class to acquire properties and methods from another class.
A child class can reuse functionality from its parent class.
Encapsulation means bundling data and methods together inside a class.
It helps protect the internal state of an object.
Polymorphism allows the same interface to behave differently in different situations.
Java applications are commonly used for backend systems, enterprise applications,
Android development, and distributed systems.
Java also provides automatic memory management through garbage collection.
`,
  },
  {
    id: 2,
    text: `
A REST API allows applications to communicate with each other over HTTP.
REST commonly uses HTTP methods such as GET, POST, PUT, PATCH, and DELETE.
GET is generally used to retrieve data.
POST is commonly used to create new data.
PUT and PATCH are used to update resources.
DELETE is used to remove resources.
REST APIs commonly exchange data using JSON.
A backend application can expose REST endpoints that frontend applications consume.
Authentication can be implemented using techniques such as JWT tokens.
`,
  },
  {
    id: 3,
    text: `
Artificial intelligence is a field of computer science focused on building systems
that can perform tasks that normally require human intelligence.
Machine learning is a subset of artificial intelligence.
Machine learning systems learn patterns from data.
Supervised learning uses labeled training data.
Unsupervised learning works with data without predefined labels.
Deep learning uses neural networks with multiple layers.
Large language models are machine learning models trained on large amounts of text.
They can generate, summarize, classify, and transform text.
`,
  },
];

module.exports = {
  documents,
};