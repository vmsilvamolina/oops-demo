# "It's Britney, b*tch" — imagen armada a las apuradas un viernes a las 18:00
FROM node:16

WORKDIR /app
COPY . .
RUN npm install

EXPOSE 3000
CMD ["npm", "start"]
