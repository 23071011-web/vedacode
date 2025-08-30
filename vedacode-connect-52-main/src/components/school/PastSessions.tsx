import React from 'react';
import { Calendar, Clock, Users, Star, Download, MessageSquare, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface PastSessionsProps {
  onFeedback: (sessionId: string) => void;
}

const PastSessions: React.FC<PastSessionsProps> = ({ onFeedback }) => {
  // Mock data - in real app, this would come from Supabase
  const pastSessions = [
    {
      id: 'past-1',
      title: 'Basic Programming with Scratch',
      date: '2024-01-15',
      time: '10:00 AM',
      duration: '2 hours',
      students: 22,
      level: 'Beginner',
      rating: 4.8,
      feedback: 'Students were highly engaged and created amazing projects!',
      mentor: {
        name: 'John Smith',
        avatar: '',
        college: 'UC Berkeley',
        rating: 4.9,
      },
      location: 'Computer Lab B',
      certificate: true,
      hasReport: true,
      studentFeedback: true,
    },
    {
      id: 'past-2',
      title: 'Introduction to 3D Printing',
      date: '2024-01-10',
      time: '2:00 PM',
      duration: '3 hours',
      students: 16,
      level: 'Intermediate',
      rating: 4.9,
      feedback: 'Excellent hands-on learning experience!',
      mentor: {
        name: 'Emma Wilson',
        avatar: '',
        college: 'Georgia Tech',
        rating: 4.8,
      },
      location: 'Maker Space',
      certificate: true,
      hasReport: true,
      studentFeedback: true,
    },
    {
      id: 'past-3',
      title: 'Cybersecurity Basics',
      date: '2024-01-05',
      time: '1:00 PM',
      duration: '2 hours',
      students: 28,
      level: 'Advanced',
      rating: 4.7,
      feedback: 'Great introduction to online safety and security principles.',
      mentor: {
        name: 'David Kim',
        avatar: '',
        college: 'Carnegie Mellon',
        rating: 4.9,
      },
      location: 'Computer Lab A',
      certificate: true,
      hasReport: false,
      studentFeedback: false,
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-blue-100 text-blue-800';
      case 'Intermediate':
        return 'bg-purple-100 text-purple-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'fill-primary-glow text-primary-glow'
            : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Past Sessions</h2>
          <p className="text-muted-foreground">Completed workshops with feedback and certificates</p>
        </div>
        <Badge variant="secondary" className="text-lg px-3 py-1">
          {pastSessions.length} Completed
        </Badge>
      </div>

      <div className="grid gap-6">
        {pastSessions.map((session) => (
          <Card key={session.id} className="vedic-shadow-cool hover:vedic-shadow-warm vedic-transition">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-xl">{session.title}</CardTitle>
                    {session.certificate && (
                      <Award className="h-5 w-5 text-primary-glow" />
                    )}
                  </div>
                  <CardDescription>
                    {session.feedback}
                  </CardDescription>
                </div>
                <Badge className={getLevelColor(session.level)}>
                  {session.level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Session Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="font-medium">{session.date}</span>
                    <Clock className="h-4 w-4 text-secondary ml-3" />
                    <span>{session.time} ({session.duration})</span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="h-4 w-4 text-primary" />
                    <span>{session.students} students participated</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Rating:</span>
                    <div className="flex items-center gap-1">
                      {renderStars(session.rating)}
                      <span className="text-sm ml-1">{session.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Mentor Info & Actions */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={session.mentor.avatar} />
                      <AvatarFallback>
                        {session.mentor.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{session.mentor.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {session.mentor.college}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 ml-auto">
                      <Star className="h-4 w-4 fill-primary-glow text-primary-glow" />
                      <span className="text-sm font-medium">{session.mentor.rating}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {session.certificate && (
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" />
                        Certificate
                      </Button>
                    )}
                    
                    {session.hasReport && (
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" />
                        Session Report
                      </Button>
                    )}

                    {!session.studentFeedback && (
                      <Button 
                        variant="volunteer" 
                        size="sm"
                        onClick={() => onFeedback(session.id)}
                        className="gap-2"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Give Feedback
                      </Button>
                    )}

                    {session.studentFeedback && (
                      <Button variant="outline" size="sm" className="gap-2" disabled>
                        <MessageSquare className="h-4 w-4" />
                        Feedback Sent
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {pastSessions.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No Past Sessions</h3>
            <p className="text-muted-foreground">
              Your completed workshops will appear here.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PastSessions;