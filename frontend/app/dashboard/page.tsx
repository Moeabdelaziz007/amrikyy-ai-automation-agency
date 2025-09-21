'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Activity, 
  TrendingUp, 
  Zap, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  Settings,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Play,
  Pause,
  Square,
  BarChart3,
  Users,
  Database,
  Cpu
} from 'lucide-react';
import { Button, NeonButton, GlassButton } from '@/components/ui/Button';
import { GradientText } from '@/components/ui/GradientText';
import { NeonBorder } from '@/components/ui/NeonBorder';

interface DashboardStats {
  totalAgents: number;
  activeAgents: number;
  completedTasks: number;
  successRate: number;
  totalUsers: number;
  systemHealth: 'healthy' | 'warning' | 'critical';
}

interface Agent {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'idle' | 'running' | 'error';
  lastRun: Date;
  successRate: number;
  tasksCompleted: number;
  avatar: string;
}

interface RecentActivity {
  id: string;
  type: 'task_completed' | 'agent_started' | 'error' | 'user_action';
  message: string;
  timestamp: Date;
  agent?: string;
  status: 'success' | 'warning' | 'error';
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalAgents: 6,
    activeAgents: 4,
    completedTasks: 1247,
    successRate: 94.2,
    totalUsers: 23,
    systemHealth: 'healthy'
  });

  const [agents, setAgents] = useState<Agent[]>([
    {
      id: '1',
      name: 'Content Creator',
      type: 'content',
      status: 'running',
      lastRun: new Date(Date.now() - 1000 * 60 * 5),
      successRate: 96.5,
      tasksCompleted: 342,
      avatar: '📝'
    },
    {
      id: '2',
      name: 'Code Generator',
      type: 'code',
      status: 'active',
      lastRun: new Date(Date.now() - 1000 * 60 * 15),
      successRate: 98.1,
      tasksCompleted: 189,
      avatar: '💻'
    },
    {
      id: '3',
      name: 'Research Assistant',
      type: 'research',
      status: 'idle',
      lastRun: new Date(Date.now() - 1000 * 60 * 60 * 2),
      successRate: 92.3,
      tasksCompleted: 156,
      avatar: '🔍'
    },
    {
      id: '4',
      name: 'Design Creator',
      type: 'design',
      status: 'active',
      lastRun: new Date(Date.now() - 1000 * 60 * 30),
      successRate: 89.7,
      tasksCompleted: 98,
      avatar: '🎨'
    }
  ]);

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'task_completed',
      message: 'Content Creator completed blog post generation',
      timestamp: new Date(Date.now() - 1000 * 60 * 2),
      agent: 'Content Creator',
      status: 'success'
    },
    {
      id: '2',
      type: 'agent_started',
      message: 'Code Generator started new task',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      agent: 'Code Generator',
      status: 'success'
    },
    {
      id: '3',
      type: 'error',
      message: 'Design Creator encountered an error',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      agent: 'Design Creator',
      status: 'error'
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-cyber-blue';
      case 'active': return 'text-neon-green';
      case 'idle': return 'text-gray-400';
      case 'error': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <Activity className="w-4 h-4 animate-pulse" />;
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'idle': return <Clock className="w-4 h-4" />;
      case 'error': return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="min-h-screen bg-carbon-black text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <GradientText variant="primary" size="2xl" weight="bold">
                AI Dashboard
              </GradientText>
              <p className="text-gray-400 mt-1">
                Monitor and manage your AI automation agents
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search agents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-neon-green focus:outline-none w-64"
                />
              </div>
              
              <NeonButton leftIcon={<Plus className="w-4 h-4" />}>
                New Agent
              </NeonButton>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <NeonBorder variant="neon-green" intensity="low">
              <div className="bg-card/80 backdrop-blur-xl p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-neon-green/10 rounded-lg">
                    <Bot className="w-6 h-6 text-neon-green" />
                  </div>
                  <span className="text-2xl font-bold text-neon-green">
                    {stats.totalAgents}
                  </span>
                </div>
                <h3 className="text-white font-medium mb-1">Total Agents</h3>
                <p className="text-gray-400 text-sm">
                  {stats.activeAgents} currently active
                </p>
              </div>
            </NeonBorder>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <NeonBorder variant="cyber-blue" intensity="low">
              <div className="bg-card/80 backdrop-blur-xl p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-cyber-blue/10 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-cyber-blue" />
                  </div>
                  <span className="text-2xl font-bold text-cyber-blue">
                    {stats.completedTasks.toLocaleString()}
                  </span>
                </div>
                <h3 className="text-white font-medium mb-1">Tasks Completed</h3>
                <p className="text-gray-400 text-sm">
                  +12% from last month
                </p>
              </div>
            </NeonBorder>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <NeonBorder variant="electric-purple" intensity="low">
              <div className="bg-card/80 backdrop-blur-xl p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-electric-purple/10 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-electric-purple" />
                  </div>
                  <span className="text-2xl font-bold text-electric-purple">
                    {stats.successRate}%
                  </span>
                </div>
                <h3 className="text-white font-medium mb-1">Success Rate</h3>
                <p className="text-gray-400 text-sm">
                  Above industry average
                </p>
              </div>
            </NeonBorder>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <NeonBorder variant="warning-orange" intensity="low">
              <div className="bg-card/80 backdrop-blur-xl p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-warning-orange/10 rounded-lg">
                    <Cpu className="w-6 h-6 text-warning-orange" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-neon-green">
                      Healthy
                    </span>
                  </div>
                </div>
                <h3 className="text-white font-medium mb-1">System Health</h3>
                <p className="text-gray-400 text-sm">
                  All systems operational
                </p>
              </div>
            </NeonBorder>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Agents List */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Active Agents</h2>
              <div className="flex items-center gap-2">
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-neon-green focus:outline-none"
                >
                  <option value="all">All Agents</option>
                  <option value="active">Active</option>
                  <option value="running">Running</option>
                  <option value="idle">Idle</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {agents.map((agent, index) => (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <NeonBorder variant="neon-green" intensity="low">
                      <div className="bg-card/80 backdrop-blur-xl p-6 rounded-xl">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="text-3xl">{agent.avatar}</div>
                            <div>
                              <h3 className="text-white font-medium text-lg">
                                {agent.name}
                              </h3>
                              <div className="flex items-center gap-2 mt-1">
                                {getStatusIcon(agent.status)}
                                <span className={`text-sm font-medium ${getStatusColor(agent.status)}`}>
                                  {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                                </span>
                                <span className="text-gray-400 text-sm">
                                  • Last run {formatTimeAgo(agent.lastRun)}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="text-white font-medium">
                                {agent.successRate}%
                              </div>
                              <div className="text-gray-400 text-sm">
                                Success Rate
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className="text-white font-medium">
                                {agent.tasksCompleted}
                              </div>
                              <div className="text-gray-400 text-sm">
                                Tasks
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                className="text-neon-green hover:bg-neon-green/10"
                              >
                                {agent.status === 'running' ? (
                                  <Pause className="w-4 h-4" />
                                ) : (
                                  <Play className="w-4 h-4" />
                                )}
                              </Button>
                              
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                className="text-gray-400 hover:bg-white/10"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Progress bar for running agents */}
                        {agent.status === 'running' && (
                          <div className="mt-4">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm text-gray-400">
                                Processing task...
                              </span>
                              <span className="text-sm text-white">
                                67%
                              </span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-2">
                              <motion.div
                                className="h-full bg-gradient-to-r from-neon-green to-cyber-blue rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: '67%' }}
                                transition={{ duration: 1 }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </NeonBorder>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-xl font-bold text-white mb-6">Recent Activity</h2>
            
            <NeonBorder variant="cyber-blue" intensity="low">
              <div className="bg-card/80 backdrop-blur-xl p-6 rounded-xl">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 bg-white/5 rounded-lg"
                    >
                      <div className={`p-2 rounded-full ${
                        activity.status === 'success' ? 'bg-neon-green/10' :
                        activity.status === 'warning' ? 'bg-warning-orange/10' :
                        'bg-red-500/10'
                      }`}>
                        {activity.status === 'success' ? (
                          <CheckCircle className="w-4 h-4 text-neon-green" />
                        ) : activity.status === 'warning' ? (
                          <AlertTriangle className="w-4 h-4 text-warning-orange" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-red-400" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <p className="text-white text-sm">
                          {activity.message}
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                          {formatTimeAgo(activity.timestamp)}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t border-white/10">
                  <Button variant="ghost" className="w-full text-neon-green">
                    View All Activity
                  </Button>
                </div>
              </div>
            </NeonBorder>

            {/* Quick Actions */}
            <div className="mt-8">
              <h3 className="text-lg font-medium text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <GlassButton className="w-full justify-start" leftIcon={<Plus className="w-4 h-4" />}>
                  Create New Agent
                </GlassButton>
                <GlassButton className="w-full justify-start" leftIcon={<BarChart3 className="w-4 h-4" />}>
                  View Analytics
                </GlassButton>
                <GlassButton className="w-full justify-start" leftIcon={<Settings className="w-4 h-4" />}>
                  System Settings
                </GlassButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}