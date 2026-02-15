https://www.youtube.com/watch?v=q8d6An4a60E


docker-compose up -d
docker-compose ps
docker-compose logs

npx sequelize-cli db:seed:all   

translate protoc protoc --js_out=import_style=commonjs,binary:generate --grpc-web_out=import_style=commonjs,mode=grpcwebtext:generate proto/*.proto  

protoc --proto_path=proto --js_out=import_style=commonjs,binary:generate --grpc-web_out=import_style=commonjs,mode=grpcwebtext:generate proto/*.proto


 grpcurl -plaintext localhost:9090 list

 grpcurl -plaintext localhost:9090 list auth.AuthencationService

 grpcurl -plaintext -proto auth.proto localhost:9090 describe auth.AuthencationService.Login

 grpcurl -plaintext -d '{"username": "thanh5593@gmail.com", "password": "thanhkute123"}' localhost:9090 auth.AuthencationService.Login


https://smarthr.dreamstechnologies.com/react/template/departments

https://github.com/benjsicam/nodejs-grpc-labs/tree/main/src

https://dleohr.dreamstechnologies.com/template-1/dleohr-vertical/calendar.html?fbclid=IwAR20rabOa5AFIZPbTbFQd2O9IHaBly5hQa8TxZ6m3tXbRUdRcaxhSvq5sNA_aem_AVv2Fw5r31EYzfjxJWVPKSf88VSN1-cEC381AL7hMfIJUEU09X7jbyt_ni1eVtiVCWP5cKMnsCuiJwkpNAqzeh2t

https://github.com/parkgeonhu/react-gRPC-chat

istio dùng cho k8s 

https://github.com/davydocsurg/chat-server/tree/develop

   // const must = [];
    
    // if (query) {
    //   must.push({
    //     multi_match: {
    //       query,
    //       fields: ["username", "name", "password"],
    //       type: 'best_fields'
    //     }
    //   });
    // }

    // must.push({
    //   term: {
    //     isActive: "true"
    //   }
    // });
