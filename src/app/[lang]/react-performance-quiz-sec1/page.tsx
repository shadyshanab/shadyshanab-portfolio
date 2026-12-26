import type { Metadata } from 'next';
import Quiz from '@/components/quiz';
import { getQuiz } from '@/data/quiz';
import { getDictionary } from '@/i18n/dictionaries';
import { type LangProps, readParams } from '@/i18n/params';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    const { metaTitle: title, metaDescription: description } = getDictionary(locale).quiz;
    return { title, description, robots: 'noindex, nofollow' };
}

const QuizPage = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    return <Quiz questions={getQuiz(locale)} />;
};

export default QuizPage;
