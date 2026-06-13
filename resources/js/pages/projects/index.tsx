import React from 'react';
import PageHeading from '@/components/main/page-heading';
import Wrapper from '@/components/ui/wrapper';
import MainLayout from '@/layouts/main-layout';

export default function ProjectsIndex() {
    return (
        <div className="py-24">
            <Wrapper>
                <PageHeading
                    heading={'Projects by Target Cranes'}
                    subHeading={
                        'Over 25 years of industry leadership in engineering solutions. We pride ourselves on zero safety liabilities and our commitment to SANS 10124 standards across South Africa.'
                    }
                    badge={'Completed Projects'}
                />
            </Wrapper>
        </div>
    );
}

ProjectsIndex.displayName = 'ProjectsIndex';

ProjectsIndex.layout = MainLayout;
