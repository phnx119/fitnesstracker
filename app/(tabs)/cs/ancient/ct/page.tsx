'use client';

import TabContentStack from '@/components/TabContentStack';
import { useI18n } from '@/lib/useI18n';
import spawn1End from '@/public/csLineups/ancient/ct/instaElbow/spawn1End.webp';
import spawn1Start from '@/public/csLineups/ancient/ct/instaElbow/spawn1Start.webp';
import spawn2End from '@/public/csLineups/ancient/ct/instaElbow/spawn2End.webp';
import spawn2Start from '@/public/csLineups/ancient/ct/instaElbow/spawn2Start.webp';
import spawn3End from '@/public/csLineups/ancient/ct/instaElbow/spawn3End.webp';
import spawn3Start from '@/public/csLineups/ancient/ct/instaElbow/spawn3Start.webp';
import spawn4End from '@/public/csLineups/ancient/ct/instaElbow/spawn4End.webp';
import spawn4Start from '@/public/csLineups/ancient/ct/instaElbow/spawn4Start.webp';
import spawn5End from '@/public/csLineups/ancient/ct/instaElbow/spawn5End.webp';
import spawn5Start from '@/public/csLineups/ancient/ct/instaElbow/spawn5Start.webp';
import { Stack } from '@mui/material';
import CsImage from '../../CsImage';
import MiniHeader from '../../MiniHeader';

export default function AncientCt() {
    const { t } = useI18n();
    return (
        <TabContentStack>
            <MiniHeader title={t.cs.ancientCtHeader} />
            <Stack>
                <Stack direction="row" sx={{ height: 120, gap: 1 }}>
                    <CsImage
                        src={spawn1Start}
                        text={`1 ${t.cs.start}`}
                        jump
                        lmb
                        w
                    />

                    <CsImage
                        src={spawn2Start}
                        text={`2 ${t.cs.start}`}
                        jump
                        lmb
                        w
                    />

                    <CsImage
                        src={spawn3Start}
                        text={`3 ${t.cs.start}`}
                        jump
                        lmb
                        w
                    />

                    <CsImage
                        src={spawn4Start}
                        text={`4 ${t.cs.start}`}
                        jump
                        lmb
                        w
                    />

                    <CsImage
                        src={spawn5Start}
                        text={`5 ${t.cs.start}`}
                        jump
                        lmb
                        w
                    />
                </Stack>

                <Stack direction="row" sx={{ height: 120, gap: 1 }}>
                    <CsImage src={spawn1End} text={`1 ${t.cs.end}`} />

                    <CsImage src={spawn2End} text={`2 ${t.cs.end}`} />

                    <CsImage src={spawn3End} text={`3 ${t.cs.end}`} />

                    <CsImage src={spawn4End} text={`4 ${t.cs.end}`} />

                    <CsImage src={spawn5End} text={`5 ${t.cs.end}`} />
                </Stack>
            </Stack>
        </TabContentStack>
    );
}
