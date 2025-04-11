
const TrustedBySection = () => {
  // Sample logos - in a real implementation, you would use actual client logos
  const clients = [
    { id: 1, name: "Client 1" },
    { id: 2, name: "Client 2" },
    { id: 3, name: "Client 3" },
    { id: 4, name: "Client 4" },
    { id: 5, name: "Client 5" },
    { id: 6, name: "Client 6" },
  ];

  return (
    <section className="py-16 px-6 md:px-12 bg-dark-200">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">
          Trusted by <span className="text-gradient-olive">Industry Leaders</span>
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {clients.map((client) => (
            <div
              key={client.id}
              className="w-24 h-24 bg-dark-100 rounded-md flex items-center justify-center border border-olive/10"
            >
              <div className="text-olive opacity-80 text-xl font-semibold">
                {client.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
