const contributors = [
  {
    avatarUrl: "https://i.pravatar.cc/150?img=1",
    handle: "John",
  },
  {
    avatarUrl: "https://i.pravatar.cc/150?img=2",
    handle: "Sarah",
  },
  {
    avatarUrl: "https://i.pravatar.cc/150?img=3",
    handle: "David",
  },
];

export default function Contributors() {
  return (
    <div className="mt-3 flex -space-x-2 overflow-hidden">
      {contributors.map((user, index) => (
        <img
          key={index}
          className="inline-block h-12 w-12 rounded-full ring-2 ring-white"
          src={user.avatarUrl}
          alt={user.handle}
        />
      ))}
    </div>
  );
}