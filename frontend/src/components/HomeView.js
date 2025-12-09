import React from 'react';
import { BarChart3, CheckCircle2, Clock, AlertCircle, TrendingUp } from 'lucide-react';

function HomeView({ tasks, darkMode }) {
    // Calculate statistics
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.archived || (t.columnId && t.columnId.includes('done'))).length;
    const inProgressTasks = tasks.filter(t => !t.archived && t.columnId && !t.columnId.includes('done') && !t.columnId.includes('backlog')).length;
    const overdueTasks = tasks.filter(t => {
        if (!t.dueDate || t.archived) return false;
        return new Date(t.dueDate) < new Date();
    }).length;

    // Priority distribution
    const priorityCounts = {
        High: tasks.filter(t => t.priority === 'High' && !t.archived).length,
        Medium: tasks.filter(t => t.priority === 'Medium' && !t.archived).length,
        Low: tasks.filter(t => t.priority === 'Low' && !t.archived).length,
    };

    // Completion rate
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`p-6 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            Total Tasks
                        </h3>
                        <BarChart3 size={20} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
                    </div>
                    <p className={`text-3xl font-bold ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                        {totalTasks}
                    </p>
                </div>

                <div className={`p-6 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            Completed
                        </h3>
                        <CheckCircle2 size={20} className="text-green-500" />
                    </div>
                    <p className={`text-3xl font-bold ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                        {completedTasks}
                    </p>
                </div>

                <div className={`p-6 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            In Progress
                        </h3>
                        <Clock size={20} className="text-blue-500" />
                    </div>
                    <p className={`text-3xl font-bold ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                        {inProgressTasks}
                    </p>
                </div>

                <div className={`p-6 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            Overdue
                        </h3>
                        <AlertCircle size={20} className="text-red-500" />
                    </div>
                    <p className={`text-3xl font-bold ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                        {overdueTasks}
                    </p>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Completion Rate */}
                <div className={`p-6 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingUp size={20} className={darkMode ? 'text-slate-400' : 'text-slate-600'} />
                        <h3 className={`text-lg font-semibold ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                            Completion Rate
                        </h3>
                    </div>
                    <div className="relative">
                        <div className={`h-8 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                            <div
                                className="h-full bg-blue-600 transition-all duration-500 flex items-center justify-end pr-2"
                                style={{ width: `${completionRate}%` }}
                            >
                                {completionRate > 10 && (
                                    <span className="text-xs font-medium text-white">{completionRate}%</span>
                                )}
                            </div>
                        </div>
                        {completionRate <= 10 && (
                            <span className={`absolute top-1/2 left-2 transform -translate-y-1/2 text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                {completionRate}%
                            </span>
                        )}
                    </div>
                </div>

                {/* Priority Distribution */}
                <div className={`p-6 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                        Priority Distribution
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>High</span>
                                <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    {priorityCounts.High}
                                </span>
                            </div>
                            <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                                <div
                                    className="h-full bg-red-500 transition-all duration-500"
                                    style={{ width: `${totalTasks > 0 ? (priorityCounts.High / totalTasks) * 100 : 0}%` }}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Medium</span>
                                <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    {priorityCounts.Medium}
                                </span>
                            </div>
                            <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                                <div
                                    className="h-full bg-yellow-500 transition-all duration-500"
                                    style={{ width: `${totalTasks > 0 ? (priorityCounts.Medium / totalTasks) * 100 : 0}%` }}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Low</span>
                                <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    {priorityCounts.Low}
                                </span>
                            </div>
                            <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                                <div
                                    className="h-full bg-green-500 transition-all duration-500"
                                    style={{ width: `${totalTasks > 0 ? (priorityCounts.Low / totalTasks) * 100 : 0}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity or Summary */}
            <div className={`p-6 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                    Overview
                </h3>
                <div className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <p>
                        You have <strong>{totalTasks}</strong> total tasks, with <strong>{completedTasks}</strong> completed
                        and <strong>{inProgressTasks}</strong> currently in progress.
                    </p>
                    {overdueTasks > 0 && (
                        <p className={`mt-2 ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                            ⚠️ You have <strong>{overdueTasks}</strong> overdue task{overdueTasks > 1 ? 's' : ''} that need attention.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default HomeView;

