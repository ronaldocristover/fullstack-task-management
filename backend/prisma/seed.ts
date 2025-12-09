import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * Seed script to populate database with sample data
 * Run with: bun run db:seed
 */

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data (optional - comment out if you want to keep existing data)
  console.log('🧹 Cleaning existing data...');
  await prisma.taskAssignment.deleteMany();
  await prisma.taskLabel.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.attachment.deleteMany();
  await prisma.task.deleteMany();
  await prisma.column.deleteMany();
  await prisma.label.deleteMany();
  await prisma.workspace.deleteMany();
  await prisma.user.deleteMany();
  console.log('✅ Existing data cleaned');

  // 1. Create Users
  console.log('👤 Creating users...');
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const user1 = await prisma.user.create({
    data: {
      id: 'user-1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: hashedPassword,
      avatar: 'https://i.pravatar.cc/150?img=1',
      notificationsEnabled: true,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      id: 'user-2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      password: hashedPassword,
      avatar: 'https://i.pravatar.cc/150?img=2',
      notificationsEnabled: true,
    },
  });

  const user3 = await prisma.user.create({
    data: {
      id: 'user-3',
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      password: hashedPassword,
      notificationsEnabled: false,
    },
  });
  console.log(`✅ Created ${3} users`);

  // 2. Create Workspaces
  console.log('📁 Creating workspaces...');
  const workspace1 = await prisma.workspace.create({
    data: {
      id: 'workspace-1',
      name: 'Web Development Project',
      description: 'Main workspace for web development tasks',
      backgroundImage: null,
      userId: user1.id,
    },
  });

  const workspace2 = await prisma.workspace.create({
    data: {
      id: 'workspace-2',
      name: 'Mobile App Project',
      description: 'Workspace for mobile application development',
      backgroundImage: null,
      userId: user1.id,
    },
  });

  const workspace3 = await prisma.workspace.create({
    data: {
      id: 'workspace-3',
      name: 'Marketing Campaign',
      description: 'Marketing and content creation tasks',
      backgroundImage: null,
      userId: user2.id,
    },
  });
  console.log(`✅ Created ${3} workspaces`);

  // 3. Create Columns
  console.log('📊 Creating columns...');
  const columns1 = await Promise.all([
    prisma.column.create({
      data: {
        id: 'column-backlog-1',
        name: 'Backlog',
        order: 0,
        workspaceId: workspace1.id,
      },
    }),
    prisma.column.create({
      data: {
        id: 'column-inprogress-1',
        name: 'In Progress',
        order: 1,
        workspaceId: workspace1.id,
      },
    }),
    prisma.column.create({
      data: {
        id: 'column-done-1',
        name: 'Done',
        order: 2,
        workspaceId: workspace1.id,
      },
    }),
  ]);

  const columns2 = await Promise.all([
    prisma.column.create({
      data: {
        id: 'column-backlog-2',
        name: 'Backlog',
        order: 0,
        workspaceId: workspace2.id,
      },
    }),
    prisma.column.create({
      data: {
        id: 'column-inprogress-2',
        name: 'In Progress',
        order: 1,
        workspaceId: workspace2.id,
      },
    }),
    prisma.column.create({
      data: {
        id: 'column-done-2',
        name: 'Done',
        order: 2,
        workspaceId: workspace2.id,
      },
    }),
  ]);

  const columns3 = await Promise.all([
    prisma.column.create({
      data: {
        id: 'column-backlog-3',
        name: 'To Do',
        order: 0,
        workspaceId: workspace3.id,
      },
    }),
    prisma.column.create({
      data: {
        id: 'column-inprogress-3',
        name: 'In Progress',
        order: 1,
        workspaceId: workspace3.id,
      },
    }),
    prisma.column.create({
      data: {
        id: 'column-done-3',
        name: 'Completed',
        order: 2,
        workspaceId: workspace3.id,
      },
    }),
  ]);
  console.log(`✅ Created ${9} columns`);

  // 4. Create Labels
  console.log('🏷️ Creating labels...');
  const labels1 = await Promise.all([
    prisma.label.create({
      data: {
        id: 'label-1',
        name: 'Bug',
        color: '#EF4444',
        workspaceId: workspace1.id,
      },
    }),
    prisma.label.create({
      data: {
        id: 'label-2',
        name: 'Feature',
        color: '#10B981',
        workspaceId: workspace1.id,
      },
    }),
    prisma.label.create({
      data: {
        id: 'label-3',
        name: 'Urgent',
        color: '#F59E0B',
        workspaceId: workspace1.id,
      },
    }),
    prisma.label.create({
      data: {
        id: 'label-4',
        name: 'Documentation',
        color: '#3B82F6',
        workspaceId: workspace1.id,
      },
    }),
  ]);

  const labels2 = await Promise.all([
    prisma.label.create({
      data: {
        id: 'label-5',
        name: 'Design',
        color: '#8B5CF6',
        workspaceId: workspace2.id,
      },
    }),
    prisma.label.create({
      data: {
        id: 'label-6',
        name: 'Testing',
        color: '#EC4899',
        workspaceId: workspace2.id,
      },
    }),
  ]);
  console.log(`✅ Created ${6} labels`);

  // 5. Create Tasks
  console.log('📝 Creating tasks...');
  const task1 = await prisma.task.create({
    data: {
      id: 'task-1',
      title: 'Implement user authentication',
      description: 'Add login and registration functionality with JWT tokens',
      columnId: columns1[1].id, // In Progress
      workspaceId: workspace1.id,
      order: 0,
      priority: 'High',
      tags: ['feature', 'authentication'],
      dueDate: new Date('2024-12-31'),
      estimatedTime: 8,
      actualTime: 6,
      subtasks: [
        { id: '1', title: 'Create login form', completed: true },
        { id: '2', title: 'Implement JWT tokens', completed: true },
        { id: '3', title: 'Add password reset', completed: false },
      ],
      notes: 'Use bcrypt for password hashing',
      color: '#3B82F6',
      archived: false,
    },
  });

  const task2 = await prisma.task.create({
    data: {
      id: 'task-2',
      title: 'Fix responsive design issues',
      description: 'Mobile view is broken on small screens',
      columnId: columns1[0].id, // Backlog
      workspaceId: workspace1.id,
      order: 0,
      priority: 'Medium',
      tags: ['bug', 'css'],
      dueDate: new Date('2024-12-20'),
      estimatedTime: 4,
      actualTime: 0,
      subtasks: [],
      notes: 'Test on iPhone and Android devices',
      color: null,
      archived: false,
    },
  });

  const task3 = await prisma.task.create({
    data: {
      id: 'task-3',
      title: 'Write API documentation',
      description: 'Document all REST API endpoints',
      columnId: columns1[2].id, // Done
      workspaceId: workspace1.id,
      order: 0,
      priority: 'Low',
      tags: ['documentation'],
      dueDate: null,
      estimatedTime: 6,
      actualTime: 5,
      subtasks: [
        { id: '1', title: 'Document auth endpoints', completed: true },
        { id: '2', title: 'Document task endpoints', completed: true },
      ],
      notes: 'Use OpenAPI/Swagger format',
      color: null,
      archived: false,
    },
  });

  const task4 = await prisma.task.create({
    data: {
      id: 'task-4',
      title: 'Design mobile app UI',
      description: 'Create wireframes and mockups for mobile app',
      columnId: columns2[1].id, // In Progress
      workspaceId: workspace2.id,
      order: 0,
      priority: 'High',
      tags: ['design', 'mobile'],
      dueDate: new Date('2024-12-25'),
      estimatedTime: 12,
      actualTime: 8,
      subtasks: [
        { id: '1', title: 'Create wireframes', completed: true },
        { id: '2', title: 'Design color scheme', completed: true },
        { id: '3', title: 'Create high-fidelity mockups', completed: false },
      ],
      notes: 'Follow Material Design guidelines',
      color: '#8B5CF6',
      archived: false,
    },
  });

  const task5 = await prisma.task.create({
    data: {
      id: 'task-5',
      title: 'Write unit tests',
      description: 'Add comprehensive unit tests for core functionality',
      columnId: columns2[0].id, // Backlog
      workspaceId: workspace2.id,
      order: 0,
      priority: 'Medium',
      tags: ['testing', 'quality'],
      dueDate: new Date('2024-12-30'),
      estimatedTime: 10,
      actualTime: 0,
      subtasks: [],
      notes: 'Aim for 80% code coverage',
      color: null,
      archived: false,
    },
  });

  const task6 = await prisma.task.create({
    data: {
      id: 'task-6',
      title: 'Create social media posts',
      description: 'Design and schedule posts for product launch',
      columnId: columns3[0].id, // To Do
      workspaceId: workspace3.id,
      order: 0,
      priority: 'High',
      tags: ['marketing', 'social-media'],
      dueDate: new Date('2024-12-15'),
      estimatedTime: 4,
      actualTime: 0,
      subtasks: [
        { id: '1', title: 'Design graphics', completed: false },
        { id: '2', title: 'Write captions', completed: false },
        { id: '3', title: 'Schedule posts', completed: false },
      ],
      notes: 'Target platforms: Twitter, LinkedIn, Instagram',
      color: null,
      archived: false,
    },
  });
  console.log(`✅ Created ${6} tasks`);

  // 6. Create Task Labels
  console.log('🔗 Creating task labels...');
  await Promise.all([
    prisma.taskLabel.create({
      data: {
        id: 'task-label-1',
        taskId: task1.id,
        labelId: labels1[1].id, // Feature
      },
    }),
    prisma.taskLabel.create({
      data: {
        id: 'task-label-2',
        taskId: task1.id,
        labelId: labels1[2].id, // Urgent
      },
    }),
    prisma.taskLabel.create({
      data: {
        id: 'task-label-3',
        taskId: task2.id,
        labelId: labels1[0].id, // Bug
      },
    }),
    prisma.taskLabel.create({
      data: {
        id: 'task-label-4',
        taskId: task3.id,
        labelId: labels1[3].id, // Documentation
      },
    }),
    prisma.taskLabel.create({
      data: {
        id: 'task-label-5',
        taskId: task4.id,
        labelId: labels2[0].id, // Design
      },
    }),
    prisma.taskLabel.create({
      data: {
        id: 'task-label-6',
        taskId: task5.id,
        labelId: labels2[1].id, // Testing
      },
    }),
  ]);
  console.log(`✅ Created ${6} task labels`);

  // 7. Create Attachments
  console.log('📎 Creating attachments...');
  await Promise.all([
    prisma.attachment.create({
      data: {
        id: 'attachment-1',
        taskId: task1.id,
        filename: 'auth-flow-diagram.pdf',
        filepath: 'uploads/auth-flow-diagram.pdf',
        fileSize: 245760,
        mimeType: 'application/pdf',
      },
    }),
    prisma.attachment.create({
      data: {
        id: 'attachment-2',
        taskId: task1.id,
        filename: 'jwt-spec.md',
        filepath: 'uploads/jwt-spec.md',
        fileSize: 8192,
        mimeType: 'text/markdown',
      },
    }),
    prisma.attachment.create({
      data: {
        id: 'attachment-3',
        taskId: task4.id,
        filename: 'mobile-wireframes.fig',
        filepath: 'uploads/mobile-wireframes.fig',
        fileSize: 524288,
        mimeType: 'application/octet-stream',
      },
    }),
  ]);
  console.log(`✅ Created ${3} attachments`);

  // 8. Create Comments
  console.log('💬 Creating comments...');
  await Promise.all([
    prisma.comment.create({
      data: {
        id: 'comment-1',
        taskId: task1.id,
        authorName: user1.name,
        content: 'Great progress! The JWT implementation looks solid.',
      },
    }),
    prisma.comment.create({
      data: {
        id: 'comment-2',
        taskId: task1.id,
        authorName: user2.name,
        content: 'Should we add refresh token functionality?',
      },
    }),
    prisma.comment.create({
      data: {
        id: 'comment-3',
        taskId: task2.id,
        authorName: user1.name,
        content: 'I found the issue - it\'s in the media queries. Fixing now.',
      },
    }),
    prisma.comment.create({
      data: {
        id: 'comment-4',
        taskId: task4.id,
        authorName: user2.name,
        content: 'The color scheme looks great! Can we add more animations?',
      },
    }),
  ]);
  console.log(`✅ Created ${4} comments`);

  // 9. Create Task Assignments
  console.log('👥 Creating task assignments...');
  await Promise.all([
    prisma.taskAssignment.create({
      data: {
        id: 'assignment-1',
        taskId: task1.id,
        userId: user1.id,
      },
    }),
    prisma.taskAssignment.create({
      data: {
        id: 'assignment-2',
        taskId: task1.id,
        userId: user2.id,
      },
    }),
    prisma.taskAssignment.create({
      data: {
        id: 'assignment-3',
        taskId: task2.id,
        userId: user1.id,
      },
    }),
    prisma.taskAssignment.create({
      data: {
        id: 'assignment-4',
        taskId: task3.id,
        userId: user3.id,
      },
    }),
    prisma.taskAssignment.create({
      data: {
        id: 'assignment-5',
        taskId: task4.id,
        userId: user2.id,
      },
    }),
    prisma.taskAssignment.create({
      data: {
        id: 'assignment-6',
        taskId: task5.id,
        userId: user1.id,
      },
    }),
    prisma.taskAssignment.create({
      data: {
        id: 'assignment-7',
        taskId: task6.id,
        userId: user2.id,
      },
    }),
  ]);
  console.log(`✅ Created ${7} task assignments`);

  console.log('\n✨ Seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`   - Users: ${3}`);
  console.log(`   - Workspaces: ${3}`);
  console.log(`   - Columns: ${9}`);
  console.log(`   - Labels: ${6}`);
  console.log(`   - Tasks: ${6}`);
  console.log(`   - Task Labels: ${6}`);
  console.log(`   - Attachments: ${3}`);
  console.log(`   - Comments: ${4}`);
  console.log(`   - Task Assignments: ${7}`);
  console.log('\n🔑 Login credentials:');
  console.log('   Email: john.doe@example.com | Password: password123');
  console.log('   Email: jane.smith@example.com | Password: password123');
  console.log('   Email: bob.johnson@example.com | Password: password123');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
