const Loading = () => {
    return (
        <>
            <style>{`
        .hg-section {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #0e0e0e;
        }
        .hg-circle {
          position: relative;
          width: 130px;
          height: 130px;
          background-color: rgb(71, 60, 60);
          border-radius: 50%;
          flex-shrink: 0;
        }
        /* centered inside the circle no matter what */
        .hg-glass {
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          margin: auto;
          width: 46px;
          height: 68px;
          transform-origin: center center;
          animation: hgFlip 3s infinite;
        }
        .hg-bulb-top,
        .hg-bulb-bottom {
          position: absolute;
          left: 0;
          width: 46px;
          height: 31px;
          background: #777;
          overflow: hidden;
        }
        .hg-bulb-top {
          top: 0;
          border-radius: 0 0 50% 50% / 0 0 100% 100%;
        }
        .hg-bulb-bottom {
          bottom: 0;
          border-radius: 50% 50% 0 0 / 100% 100% 0 0;
        }
        .hg-sand-top,
        .hg-sand-bottom {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          background: #ddd;
        }
        .hg-sand-top {
          height: 100%;
          animation: hgSandTop 3s infinite linear;
        }
        .hg-sand-bottom {
          height: 0;
          animation: hgSandBottom 3s infinite linear;
        }
        .hg-stream {
          position: absolute;
          left: 22px;
          top: 28px;
          width: 2px;
          height: 39px;
          background: #ddd;
          animation: hgStream 3s infinite linear;
        }
        .hg-cap-top,
        .hg-cap-bottom {
          position: absolute;
          left: -2px;
          width: 50px;
          height: 4px;
          background: #999;
          border-radius: 2px;
          z-index: 2;
        }
        .hg-cap-top { top: 0; }
        .hg-cap-bottom { bottom: 0; }

        @keyframes hgFlip {
          0%, 80% { transform: rotate(0deg); animation-timing-function: ease-in-out; }
          100%    { transform: rotate(180deg); }
        }
        @keyframes hgSandTop {
          0%        { height: 100%; }
          80%, 100% { height: 0; }
        }
        @keyframes hgSandBottom {
          0%        { height: 0; }
          80%, 100% { height: 100%; }
        }
        @keyframes hgStream {
          0%, 76%   { opacity: 1; }
          80%, 100% { opacity: 0; }
        }
      `}</style>

            <div className="hg-section">
                <div className="hg-circle">
                    <div className="hg-glass">
                        <div className="hg-bulb-top">
                            <div className="hg-sand-top"></div>
                        </div>
                        <div className="hg-bulb-bottom">
                            <div className="hg-sand-bottom"></div>
                        </div>
                        <div className="hg-stream"></div>
                        <div className="hg-cap-top"></div>
                        <div className="hg-cap-bottom"></div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Loading;
