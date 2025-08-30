import React, { useEffect, useState } from "react";

interface Topic {
  id: number;
  title: string;
  scheduledDate: string;
}

const TopicNotifications: React.FC = () => {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(new Date());

  // Update "now" every second for countdown
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Mock data directly
    const mockTopics: Topic[] = [
      {
        id: 1,
        title: "Algebra: Quadratic Equations",
        scheduledDate: "2025-09-01T10:00:00Z",
      },
      {
        id: 2,
        title: "History: Ancient Civilizations",
        scheduledDate: "2025-09-02T10:00:00Z",
      },
    ];

    setTopics(mockTopics);
    setLoading(false);
  }, []);

  const getTimeLeft = (scheduledDate: string) => {
    const diff = new Date(scheduledDate).getTime() - now.getTime();
    if (diff <= 0) return "Ongoing / Completed";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  const handleJoin = (topic: Topic) => {
    alert(`Joining topic: ${topic.title}`);
    // Redirect to meeting/class page here
  };

  if (loading) return <p>Loading upcoming topics...</p>;
  if (topics.length === 0) return <p>No upcoming topics scheduled.</p>;

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-800">UPCOMING TOPIC</h2>
      <ul className="space-y-3">
        {topics.map((topic) => (
          <li
            key={topic.id}
            className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200/50 shadow-md flex justify-between items-center hover:from-blue-100 hover:to-blue-200 transition-all"
          >
            <div>
              <p className="font-semibold text-gray-900">{topic.title}</p>
              <p className="text-sm text-gray-600">
                {new Date(topic.scheduledDate).toLocaleDateString()} | Time left:{" "}
                {getTimeLeft(topic.scheduledDate)}
              </p>
            </div>
            <button
              onClick={() => handleJoin(topic)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:scale-105 hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Join
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopicNotifications;
