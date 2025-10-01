export interface DemoDay {
  video_link: string;
  video_thumbnail: string;
}

export interface FeaturedProject {
  project_link: string;
  project_thumbnail: string;
  student_name: string;
  project_name: string;
  tech_stack: string;
}

export interface NextDemoDay {
  date: string;
  timestamp: string;
}

export interface DemoDayPageData {
  demo_day_info: NextDemoDay;
  past_demo_day_info: DemoDay[];
  featured_projects: FeaturedProject[];
}

export async function getDemoDayPageInfo(): Promise<DemoDayPageData> {
  try {
    // Construct absolute URL for server-side fetch
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 
                   process.env.NEXT_PUBLIC_VERCEL_URL || 
                   'http://localhost:3000';
    const apiUrl = `${baseUrl}/api/unicorn/get-config/demo_day_page_info`;
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store', // Always fetch fresh data
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching demo day page info:', error);
    
    // Fallback data in case API fails
    return {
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
  }
}