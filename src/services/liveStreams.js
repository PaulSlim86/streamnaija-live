const activeStreams = new Map();

setInterval(() => {
  activeStreams.forEach((stream, streamKey) => {
    const now = Date.now();

    stream.viewers.forEach(
      (lastSeen, viewerId) => {

        const diff = now - lastSeen;

        console.log(
          `Viewer ${viewerId} inactive for ${diff}ms`
        );

        if (diff > 60000) {
          stream.viewers.delete(viewerId);

          console.log(
            `Removed viewer from ${streamKey}`
          );
        }
      }
    );

    console.log(
      `Current viewers: ${stream.viewers.size}`
    );
  });
}, 30000);

module.exports = activeStreams;