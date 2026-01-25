'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface User {
  name: {
    first: string;
    last: string;
  };
  login: {
    uuid: string;
  };
  picture: {
    large: string;
  };
}

const roles = [
  'Frontend Developer',
  'Backend Developer',
  'UI/UX Designer',
  'Project Manager',
  'QA Engineer',
  'DevOps Engineer',
  'Product Manager',
  'Data Scientist',
];

const TeamsPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://randomuser.me/api/?results=8');
        const data = await response.json();
        setUsers(data.results);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="bg-white text-gray-800">
      <div className="py-10 md:py-20 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Meet Our Professional Team</h1>
        <p className="text-lg md:text-xl text-gray-600">
          We have a solid and experienced team in their respective fields who are ready to provide the best service for you.
        </p>
      </div>

      <div className="pb-10 md:pb-20">
        <div className="flex flex-wrap justify-center gap-8">
          {users.map((user, index) => (
            <div key={user.login.uuid} className="w-full sm:w-1/2 md:w-1/4 p-4 text-center">
              <Image src={user.picture.large} alt={`${user.name.first} ${user.name.last}`} width={300} height={300} className="w-32 h-32 rounded-full mx-auto mb-4"/>
              <h3 className="text-xl font-bold">{`${user.name.first} ${user.name.last}`}</h3>
              <p className="text-gray-600">{roles[index]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamsPage;