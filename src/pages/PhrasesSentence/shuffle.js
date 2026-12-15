// 洗牌: 返回打乱后的新数组, 不修改原数组
export const shuffleRows = list => {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
};
