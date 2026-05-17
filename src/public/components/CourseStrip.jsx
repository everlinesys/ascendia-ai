import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import api from "../../shared/api";
import { useBranding } from "../../shared/hooks/useBranding";
import { BookOpen, ChevronRight, Star } from "lucide-react";

export default function FeaturedCoursesStrip() {
    const [courses, setCourses] = useState([]);
    const [groups, setGroups] = useState([]);
    const brand = useBranding();
    const theme = brand.theme || {};

    const [scrollProgress, setScrollProgress] = useState(0);
    const scrollRef = useRef(null);

    useEffect(() => {
        async function load() {
            try {
                const [courseRes, groupRes] = await Promise.all([
                    api.get("/courses"),
                    api.get("/course-groups"),
                ]);

                setCourses(courseRes.data || []);
                setGroups(groupRes.data || []);
            } catch (err) {
                console.error(err);
            }
        }
        load();
    }, []);

    const handleScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
            setScrollProgress(progress);
        }
    };

    return (
        <section className="bg-white py-0 overflow-hidden" id="courses">
            <div
                className="max-w-screen mx-auto px-4 py-10 md:px-16 md:py-14"
                style={{ backgroundColor: brand.colors.primary }}
            >
                {/* ================= GROUP STRIPS ================= */}
                {groups.map((group, groupIdx) => (
                    <div key={group.id} className="mb-12" data-aos="fade-up">
                        
                        {/* Group Title */}
                        <div className="flex items-center justify-between mb-6 text-white px-2 md:px-0">
                            <h2 className="text-xl md:text-2xl font-black tracking-tight">
                                {group.name}
                            </h2>
                        </div>

                        {/* Responsive Layout Container: Vertical Stack on Mobile, Row Strip on Desktop */}
                        <div className="flex flex-col md:flex-row gap-6 overflow-x-none md:overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory">
                            {group.courses?.map((item, courseIdx) => {
                                const course = item.course;
                                return (
                                    <Link
                                        to={`/courses/${course.id}`}
                                        key={course.id}
                                        data-aos="fade-up"
                                        data-aos-delay={courseIdx * 50}
                                        className="w-full md:min-w-[320px] md:max-w-[340px] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group snap-start flex flex-col"
                                    >
                                        {/* Thumbnail */}
                                        <div className="h-48 bg-slate-100 overflow-hidden relative">
                                            {course.thumbnail ? (
                                                <img
                                                    src={`${api.defaults.baseURL.replace("/api", "")}${course.thumbnail}`}
                                                    alt={course.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                                />
                                            ) : (
                                                <div className="h-full flex items-center justify-center text-xs text-slate-400 font-medium">
                                                    No Preview Available
                                                </div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                            <h3 className="font-bold text-slate-900 text-base md:text-lg line-clamp-2 leading-snug group-hover:text-emerald-600 transition-colors">
                                                {course.title}
                                            </h3>

                                            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                                                        <Star size={14} fill="currentColor" /> {course.rating || 4.8}
                                                    </div>
                                                    <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                                                        <BookOpen size={14} /> {course.lessonsCount || 12} Lessons
                                                    </div>
                                                </div>
                                                <ChevronRight size={18} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}

                {/* ================= ORIGINAL STRIP (ALL COURSES) ================= */}
                <div className="mt-6" data-aos="fade-up">
                    <div className="flex items-center justify-between mb-6 text-white px-2 md:px-0">
                        <h2 className="text-xl md:text-2xl font-black tracking-tight">
                            All Courses
                        </h2>
                        <Link
                            to="/courses"
                            className="text-xs md:text-sm font-bold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all backdrop-blur-sm"
                            style={{ color: "white" }}
                        >
                            See all
                        </Link>
                    </div>

                    {/* Responsive Layout Container: Vertical Stack on Mobile, Row Strip on Desktop */}
                    <div
                        ref={scrollRef}
                        onScroll={handleScroll}
                        className="relative z-10 flex flex-col md:flex-row gap-6 overflow-x-none md:overflow-x-auto pb-6 no-scrollbar snap-x snap-mandatory"
                    >
                        {courses.slice(0, 10).map((course, idx) => (
                            <Link
                                to={`/courses/${course.id}`}
                                key={course.id}
                                data-aos="fade-up"
                                data-aos-delay={idx * 50}
                                className="w-full md:min-w-[320px] md:max-w-[340px] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group snap-start flex flex-col"
                            >
                                <div className="h-48 bg-slate-100 overflow-hidden relative">
                                    {course.thumbnail ? (
                                        <img
                                            src={`${api.defaults.baseURL.replace("/api", "")}${course.thumbnail}`}
                                            alt={course.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                        />
                                    ) : (
                                        <div className="h-full flex items-center justify-center text-xs text-slate-400 font-medium">
                                            No Preview Available
                                        </div>
                                    )}
                                </div>

                                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                    <h3 className="font-bold text-slate-900 text-base md:text-lg line-clamp-2 leading-snug group-hover:text-emerald-600 transition-colors">
                                        {course.title}
                                    </h3>
                                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                                                <Star size={14} fill="currentColor" /> {course.rating || 4.8}
                                            </div>
                                            <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                                                <BookOpen size={14} /> {course.lessonsCount || 12} Lessons
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}