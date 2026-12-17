import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const COPY = {
    en: {
        eyebrow: 'NANGAI VIP • PLAY & ENJOY',
        title: 'Your daily play space',
        intro: 'Enjoy quick challenges, collect points and track your progress.',
        points: 'Session points',
        pointsNote: 'Points are for fun only. They have no cash value and cannot be purchased, transferred or withdrawn.',
        daily: 'Daily knowledge challenge',
        question: 'Which city is the capital of Cambodia?',
        answers: ['Siem Reap', 'Phnom Penh', 'Battambang'],
        correct: 'Correct! You earned 10 points.',
        wrong: 'Not quite. Try again.',
        claimed: 'Challenge completed',
        claim: 'Check answer',
        colorTitle: 'Color focus',
        colorIntro: 'Tap the highlighted color to earn 5 points.',
        target: 'Find this color:',
        colors: ['Red', 'Blue', 'Green'],
        colorDone: 'Nice focus! You earned 5 points.',
        playAgain: 'Play again',
        features: 'More ways to enjoy',
        memory: 'Memory challenge',
        memoryText: 'A short memory game is coming soon.',
        leaderboard: 'Personal progress',
        leaderboardText: 'Your points in this visit are shown above.',
        safe: 'Free play only • No deposits • No withdrawals • No cash prizes',
        home: 'Play',
        help: 'Need help? Visit the Help Center from the menu.'
    },
    km: {
        eyebrow: 'NANGAI VIP • លេងកម្សាន្ត',
        title: 'កន្លែងកម្សាន្តប្រចាំថ្ងៃរបស់អ្នក',
        intro: 'រីករាយជាមួយការប្រកួតប្រជែងខ្លីៗ ប្រមូលពិន្ទុ និងតាមដានវឌ្ឍនភាពរបស់អ្នក។',
        points: 'ពិន្ទុក្នុងវគ្គនេះ',
        pointsNote: 'ពិន្ទុសម្រាប់កម្សាន្តប៉ុណ្ណោះ។ មិនមានតម្លៃជាសាច់ប្រាក់ មិនអាចទិញ ផ្ទេរ ឬដកបានទេ។',
        daily: 'សំណួរចំណេះដឹងប្រចាំថ្ងៃ',
        question: 'តើទីក្រុងណាជារាជធានីនៃប្រទេសកម្ពុជា?',
        answers: ['សៀមរាប', 'ភ្នំពេញ', 'បាត់ដំបង'],
        correct: 'ត្រឹមត្រូវ! អ្នកទទួលបាន ១០ ពិន្ទុ។',
        wrong: 'មិនទាន់ត្រឹមត្រូវទេ។ សូមព្យាយាមម្ដងទៀត។',
        claimed: 'បានបញ្ចប់ការប្រកួត',
        claim: 'ពិនិត្យចម្លើយ',
        colorTitle: 'ការផ្តោតអារម្មណ៍លើពណ៌',
        colorIntro: 'ចុចលើពណ៌ដែលបានបង្ហាញ ដើម្បីទទួលបាន ៥ ពិន្ទុ។',
        target: 'ស្វែងរកពណ៌នេះ៖',
        colors: ['ក្រហម', 'ខៀវ', 'បៃតង'],
        colorDone: 'ល្អណាស់! អ្នកទទួលបាន ៥ ពិន្ទុ។',
        playAgain: 'លេងម្ដងទៀត',
        features: 'វិធីកម្សាន្តបន្ថែម',
        memory: 'ការប្រកួតចងចាំ',
        memoryText: 'ហ្គេមចងចាំខ្លីៗនឹងមានក្នុងពេលឆាប់ៗនេះ។',
        leaderboard: 'វឌ្ឍនភាពផ្ទាល់ខ្លួន',
        leaderboardText: 'ពិន្ទុក្នុងការចូលមើលលើកនេះបង្ហាញខាងលើ។',
        safe: 'លេងឥតគិតថ្លៃ • គ្មានការដាក់ប្រាក់ • គ្មានការដកប្រាក់ • គ្មានរង្វាន់ជាសាច់ប្រាក់',
        home: 'លេង',
        help: 'ត្រូវការជំនួយ? សូមចូលទៅកាន់មជ្ឈមណ្ឌលជំនួយតាមម៉ឺនុយ។'
    }
};

const PlayCenter = () => {
    const { i18n } = useTranslation();
    const km = i18n.language?.toLowerCase().startsWith('km');
    const t = km ? COPY.km : COPY.en;
    const [points, setPoints] = useState(0);
    const [answer, setAnswer] = useState<number | null>(null);
    const [quizDone, setQuizDone] = useState(false);
    const [colorDone, setColorDone] = useState(false);
    const target = km ? 1 : 1;

    const checkAnswer = () => {
        if (quizDone || answer === null) return;
        if (answer === target) {
            setPoints((value) => value + 10);
            setQuizDone(true);
        }
    };

    const finishColor = () => {
        if (!colorDone) {
            setPoints((value) => value + 5);
            setColorDone(true);
        }
    };

    return (
        <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
            <Stack spacing={3}>
                <Box sx={{ p: { xs: 3, md: 5 }, borderRadius: 4, background: 'linear-gradient(125deg, #102b35 0%, #174e4b 55%, #18334d 100%)', color: '#fff' }}>
                    <Stack spacing={2} maxWidth={720}>
                        <Chip label={t.eyebrow} sx={{ alignSelf: 'flex-start', color: '#baf4d5', bgcolor: 'rgba(186,244,213,.12)', fontWeight: 800 }} />
                        <Typography variant="h3" fontWeight={900}>{t.title}</Typography>
                        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,.8)' }}>{t.intro}</Typography>
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,.1)', width: 'fit-content' }}>
                            <Typography variant="h4" fontWeight={900} color="#baf4d5">{points}</Typography>
                            <Box>
                                <Typography fontWeight={800}>{t.points}</Typography>
                                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.7)' }}>NANGAI points</Typography>
                            </Box>
                        </Box>
                    </Stack>
                </Box>

                <Typography variant="caption" color="text.secondary">{t.pointsNote}</Typography>

                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Card sx={{ height: '100%', borderRadius: 3 }}>
                            <CardContent sx={{ p: 3 }}>
                                <Stack spacing={2}>
                                    <Chip label="10 POINTS" color="success" sx={{ alignSelf: 'flex-start', fontWeight: 800 }} />
                                    <Typography variant="h5" fontWeight={800}>{t.daily}</Typography>
                                    <Typography fontWeight={700}>{t.question}</Typography>
                                    <Stack spacing={1}>
                                        {t.answers.map((item, index) => (
                                            <Button key={item} variant={answer === index ? 'contained' : 'outlined'} color="inherit" onClick={() => !quizDone && setAnswer(index)} sx={{ justifyContent: 'flex-start', borderColor: 'divider', py: 1.2 }}>
                                                {item}
                                            </Button>
                                        ))}
                                    </Stack>
                                    {quizDone ? <Typography color="success.main" fontWeight={700}>{t.correct}</Typography> : answer !== null && answer !== target ? <Typography color="text.secondary">{t.wrong}</Typography> : null}
                                    <Button variant="contained" onClick={checkAnswer} disabled={quizDone || answer === null}>{quizDone ? t.claimed : t.claim}</Button>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Card sx={{ height: '100%', borderRadius: 3 }}>
                            <CardContent sx={{ p: 3 }}>
                                <Stack spacing={2}>
                                    <Chip label="5 POINTS" color="success" sx={{ alignSelf: 'flex-start', fontWeight: 800 }} />
                                    <Typography variant="h5" fontWeight={800}>{t.colorTitle}</Typography>
                                    <Typography color="text.secondary">{t.colorIntro}</Typography>
                                    <Typography fontWeight={700}>{t.target}</Typography>
                                    <Box sx={{ width: 1, height: 76, borderRadius: 2, bgcolor: '#1976d2' }} />
                                    <Button variant="contained" color="primary" onClick={finishColor} disabled={colorDone}>{colorDone ? t.colorDone : t.colors[1]}</Button>
                                    {colorDone && <Typography color="success.main" fontWeight={700}>{t.colorDone}</Typography>}
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Typography variant="h5" fontWeight={800}>{t.features}</Typography>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Card sx={{ height: '100%', borderRadius: 3 }}>
                            <CardContent>
                                <Typography variant="h6" fontWeight={800}>{t.memory}</Typography>
                                <Typography color="text.secondary">{t.memoryText}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Card sx={{ height: '100%', borderRadius: 3 }}>
                            <CardContent>
                                <Typography variant="h6" fontWeight={800}>{t.leaderboard}</Typography>
                                <Typography color="text.secondary">{t.leaderboardText}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
                <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover' }}>
                    <Typography variant="body2" fontWeight={700}>{t.safe}</Typography>
                    <Typography variant="caption" color="text.secondary">{t.help}</Typography>
                </Box>
            </Stack>
        </Container>
    );
};

export default PlayCenter;
