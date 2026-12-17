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
        blue: 'Blue',
        colorOptions: ['Red', 'Green', 'Blue', 'Yellow'],
        colorWrong: 'Try again. Choose the highlighted color.',
        colorDone: 'Nice focus! You earned 5 points.',
        features: 'More ways to enjoy',
        memory: 'Memory challenge',
        memoryText: 'Find all three matching pairs. Complete the board to earn 15 points.',
        memoryDone: 'Great memory! You earned 15 points.',
        memoryProgress: 'Matched pairs',
        leaderboard: 'Personal progress',
        leaderboardText: 'Your points in this visit are shown above.',
        safe: 'Free play only • No deposits • No withdrawals • No cash prizes',
        help: 'Need help? Visit the Help Center from the menu.',
        reset: 'Restart this visit',
        resetNote: 'This clears your current session points and challenge progress.',
        cardHidden: 'Reveal card'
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
        blue: 'ខៀវ',
        colorOptions: ['ក្រហម', 'បៃតង', 'ខៀវ', 'លឿង'],
        colorWrong: 'សូមព្យាយាមម្ដងទៀត។ ជ្រើសរើសពណ៌ដែលបានបង្ហាញ។',
        colorDone: 'ល្អណាស់! អ្នកទទួលបាន ៥ ពិន្ទុ។',
        features: 'វិធីកម្សាន្តបន្ថែម',
        memory: 'ការប្រកួតចងចាំ',
        memoryText: 'ស្វែងរករូបភាពដែលដូចគ្នាទាំង ៣ គូ។ បញ្ចប់ដើម្បីទទួលបាន ១៥ ពិន្ទុ។',
        memoryDone: 'ចងចាំបានល្អណាស់! អ្នកទទួលបាន ១៥ ពិន្ទុ។',
        memoryProgress: 'គូដែលបានរកឃើញ',
        leaderboard: 'វឌ្ឍនភាពផ្ទាល់ខ្លួន',
        leaderboardText: 'ពិន្ទុក្នុងការចូលមើលលើកនេះបង្ហាញខាងលើ។',
        safe: 'លេងឥតគិតថ្លៃ • គ្មានការដាក់ប្រាក់ • គ្មានការដកប្រាក់ • គ្មានរង្វាន់ជាសាច់ប្រាក់',
        help: 'ត្រូវការជំនួយ? សូមចូលទៅកាន់មជ្ឈមណ្ឌលជំនួយតាមម៉ឺនុយ។',
        reset: 'ចាប់ផ្តើមវគ្គនេះឡើងវិញ',
        resetNote: 'វានឹងលុបពិន្ទុ និងវឌ្ឍនភាពក្នុងវគ្គបច្ចុប្បន្ន។',
        cardHidden: 'បង្ហាញកាត'
    }
};

const MEMORY_SYMBOLS = ['🌟', '🌙', '🍀', '🌟', '🌙', '🍀'];

const PlayCenter = () => {
    const { i18n } = useTranslation();
    const km = i18n.language?.toLowerCase().startsWith('km');
    const t = km ? COPY.km : COPY.en;
    const [points, setPoints] = useState(0);
    const [answer, setAnswer] = useState<number | null>(null);
    const [quizDone, setQuizDone] = useState(false);
    const [colorDone, setColorDone] = useState(false);
    const [colorWrong, setColorWrong] = useState(false);
    const [memoryMatched, setMemoryMatched] = useState<number[]>([]);
    const [memoryRevealed, setMemoryRevealed] = useState<number[]>([]);
    const [memoryDone, setMemoryDone] = useState(false);

    const checkAnswer = () => {
        if (quizDone || answer === null) return;
        if (answer === 1) {
            setPoints((value) => value + 10);
            setQuizDone(true);
        }
    };

    const chooseColor = (color: number) => {
        if (colorDone) return;
        if (color === 2) {
            setPoints((value) => value + 5);
            setColorDone(true);
            setColorWrong(false);
        } else {
            setColorWrong(true);
        }
    };

    const revealMemoryCard = (index: number) => {
        if (memoryDone || memoryMatched.includes(index) || memoryRevealed.includes(index)) return;

        // Keep a mismatched pair visible until the player chooses another card.
        if (memoryRevealed.length === 2) {
            setMemoryRevealed([index]);
            return;
        }

        if (memoryRevealed.length === 0) {
            setMemoryRevealed([index]);
            return;
        }

        const firstIndex = memoryRevealed[0];
        if (MEMORY_SYMBOLS[firstIndex] === MEMORY_SYMBOLS[index]) {
            const nextMatched = [...memoryMatched, firstIndex, index];
            setMemoryMatched(nextMatched);
            setMemoryRevealed([]);
            if (nextMatched.length === MEMORY_SYMBOLS.length) {
                setMemoryDone(true);
                setPoints((value) => value + 15);
            }
        } else {
            setMemoryRevealed([firstIndex, index]);
        }
    };

    const resetVisit = () => {
        setPoints(0);
        setAnswer(null);
        setQuizDone(false);
        setColorDone(false);
        setColorWrong(false);
        setMemoryMatched([]);
        setMemoryRevealed([]);
        setMemoryDone(false);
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
                                    {quizDone ? <Typography color="success.main" fontWeight={700}>{t.correct}</Typography> : answer !== null && answer !== 1 ? <Typography color="text.secondary">{t.wrong}</Typography> : null}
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
                                    <Box role="img" aria-label={t.blue} sx={{ width: 1, height: 76, borderRadius: 2, bgcolor: '#1976d2' }} />
                                    <Grid container spacing={1}>
                                        {t.colorOptions.map((option, index) => (
                                            <Grid key={option} size={{ xs: 6 }}>
                                                <Button fullWidth variant="outlined" color="inherit" onClick={() => chooseColor(index)} disabled={colorDone} sx={{ borderColor: 'divider', py: 1.2 }}>
                                                    {option}
                                                </Button>
                                            </Grid>
                                        ))}
                                    </Grid>
                                    {colorWrong && !colorDone && <Typography color="text.secondary">{t.colorWrong}</Typography>}
                                    {colorDone && <Typography color="success.main" fontWeight={700}>{t.colorDone}</Typography>}
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Typography variant="h5" fontWeight={800}>{t.features}</Typography>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card sx={{ height: '100%', borderRadius: 3 }}>
                            <CardContent sx={{ p: 3 }}>
                                <Stack spacing={2}>
                                    <Chip label="15 POINTS" color="success" sx={{ alignSelf: 'flex-start', fontWeight: 800 }} />
                                    <Typography variant="h6" fontWeight={800}>{t.memory}</Typography>
                                    <Typography color="text.secondary">{t.memoryText}</Typography>
                                    <Typography variant="caption" color="text.secondary">{t.memoryProgress}: {memoryMatched.length / 2}/3</Typography>
                                    <Grid container spacing={1}>
                                        {MEMORY_SYMBOLS.map((symbol, index) => {
                                            const visible = memoryMatched.includes(index) || memoryRevealed.includes(index);
                                            return (
                                                <Grid key={index} size={{ xs: 4 }}>
                                                    <Button fullWidth aria-label={visible ? symbol : t.cardHidden} variant={visible ? 'contained' : 'outlined'} onClick={() => revealMemoryCard(index)} disabled={memoryMatched.includes(index) || memoryDone} sx={{ minHeight: 64, fontSize: 25 }}>
                                                        {visible ? symbol : '?'}
                                                    </Button>
                                                </Grid>
                                            );
                                        })}
                                    </Grid>
                                    {memoryDone && <Typography color="success.main" fontWeight={700}>{t.memoryDone}</Typography>}
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card sx={{ height: '100%', borderRadius: 3 }}>
                            <CardContent>
                                <Typography variant="h6" fontWeight={800}>{t.leaderboard}</Typography>
                                <Typography color="text.secondary">{t.leaderboardText}</Typography>
                                <Typography variant="h3" fontWeight={900} sx={{ mt: 2 }}>{points}</Typography>
                                <Typography variant="caption" color="text.secondary">{t.points}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
                <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover' }}>
                    <Typography variant="body2" fontWeight={700}>{t.safe}</Typography>
                    <Typography variant="caption" color="text.secondary">{t.help}</Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ sm: 'center' }} sx={{ mt: 2 }}>
                        <Button variant="outlined" color="inherit" onClick={resetVisit}>{t.reset}</Button>
                        <Typography variant="caption" color="text.secondary">{t.resetNote}</Typography>
                    </Stack>
                </Box>
            </Stack>
        </Container>
    );
};

export default PlayCenter;
