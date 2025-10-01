import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Return the demo day page data
    const data = {
      demo_day_info: {
        date: '24 November 2025',
        timestamp: '2025-11-24T21:30:00Z',
      },
      past_demo_day_info: [
        {
          video_link: 'https://youtu.be/JIL3Qz9Bsn0?si=gh1wceK0hT7k4Si4',
          video_thumbnail: 'https://temporary-pub.s3.ap-south-1.amazonaws.com/Images/Demo+Day+thumbnail.png'
        },
        {
          video_link: 'https://youtu.be/JIL3Qz9Bsn0?si=gh1wceK0hT7k4Si4',
          video_thumbnail: 'https://temporary-pub.s3.ap-south-1.amazonaws.com/Images/Demo+Day+thumbnail.png'
        },
        {
          video_link: 'https://youtu.be/JIL3Qz9Bsn0?si=gh1wceK0hT7k4Si4',
          video_thumbnail: 'https://temporary-pub.s3.ap-south-1.amazonaws.com/Images/Demo+Day+thumbnail.png'
        },
        {
          video_link: 'https://youtu.be/JIL3Qz9Bsn0?si=gh1wceK0hT7k4Si4',
          video_thumbnail: 'https://temporary-pub.s3.ap-south-1.amazonaws.com/Images/Demo+Day+thumbnail.png'
        }
      ],
      featured_projects: [
        {
          project_link: 'https://youtu.be/JIL3Qz9Bsn0?si=gh1wceK0hT7k4Si4',
          project_thumbnail: 'https://temporary-pub.s3.ap-south-1.amazonaws.com/Images/Demo+Day+thumbnail.png',
          student_name: 'Vedant Salvi',
          project_name: 'Comic',
          tech_stack: 'React, Javascript'
        },
        {
          project_link: 'https://youtu.be/JIL3Qz9Bsn0?si=gh1wceK0hT7k4Si4',
          project_thumbnail: 'https://temporary-pub.s3.ap-south-1.amazonaws.com/Images/Demo+Day+thumbnail.png',
          student_name: 'Gargi',
          project_name: 'Dress',
          tech_stack: 'React, Javascript'
        },
        {
          project_link: 'https://youtu.be/JIL3Qz9Bsn0?si=gh1wceK0hT7k4Si4',
          project_thumbnail: 'https://temporary-pub.s3.ap-south-1.amazonaws.com/Images/Demo+Day+thumbnail.png',
          student_name: 'Vasavi',
          project_name: 'LinkedIn',
          tech_stack: 'React, Javascript'
        }
      ]
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in demo day API route:', error);
    return NextResponse.json(
      { error: 'Failed to fetch demo day data' },
      { status: 500 }
    );
  }
}