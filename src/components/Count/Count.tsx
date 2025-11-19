import React from 'react';

interface Props extends React.PropsWithChildren{
    count: number;
}

class Count extends React.Component<Props> {



    render() {
        const {count, children} = this.props;

        return (
            <div>
                <p>{count}</p>
                {children}
            </div>
        );
    }
}

export default Count;