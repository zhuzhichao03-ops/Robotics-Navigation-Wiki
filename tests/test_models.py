import json
import unittest
from unittest.mock import patch, MagicMock
from scripts import model_client as m


class Providers(unittest.TestCase):
    def test_one_key(self):
        for provider in m.SERVICES:
            self.assertEqual(m.credentials({"API_KEY":provider+":example"}),{provider:"example"})
            name=m.SERVICES[provider][0]
            self.assertEqual(m.credentials({name:"example"}),{provider:"example"})
        self.assertFalse(m.credentials({"API_KEY":"ambiguous"}))

    @patch.object(m.http,"build_opener")
    def test_endpoints(self, opener):
        for provider,(_,base,model) in m.SERVICES.items():
            reply = MagicMock()
            reply.read.return_value = json.dumps({"choices":[{"message":{"content":"ok"}}]}).encode()
            opener.return_value.open.return_value.__enter__.return_value = reply
            self.assertEqual(m.chat(provider,"test","prompt","data",False)[0],"ok")
            req = opener.return_value.open.call_args.args[0]
            self.assertEqual(req.full_url,base+"/chat/completions")
            self.assertEqual(json.loads(req.data)["model"],model)
            self.assertEqual(req.get_header("Authorization"),"Bearer test")
            reply.read.return_value = b'{"choices":[{"message":{"content":"{}"}}]}'
            with self.assertRaises(ValueError):
                m.chat(provider,"test","prompt","data",True)

    @patch.object(m,"chat",return_value=("ok",{}))
    def test_roles(self,chat):
        router=m.Router(dict(USE_MODELS="true",**{v[0]:"test" for v in m.SERVICES.values()}))
        for role in ("read","review","weekly"):
            router.run(role,"","",False,lambda:"local",[])
        self.assertEqual([c.args[0] for c in chat.call_args_list],["qwen","minimax","qwen"])
        router.calls=m.LIMIT
        self.assertEqual(router.run("read","","",False,lambda:"local",[]),"local")

    @patch.object(m,"chat",side_effect=ValueError("private-test-key"))
    def test_failover(self,chat):
        status=[]
        router=m.Router({"USE_MODELS":"true","DEEPSEEK_API_KEY":"private-test-key"})
        for _ in range(2):
            self.assertEqual(router.run("read","","",False,lambda:"local",status),"local")
        self.assertNotIn("private-test-key",str(status))
        self.assertEqual(chat.call_count,1)
        router.enabled=False
        with self.assertRaises(RuntimeError):
            router.run("read","","",False,lambda:"local",status)

    def test_local(self):
        self.assertEqual(m.Router({"USE_MODELS":"true"}).run("read","","",False,lambda:"local",[]),"local")

